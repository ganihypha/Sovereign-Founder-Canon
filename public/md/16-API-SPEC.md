# 16 — API-SPEC · Spesifikasi Endpoint AaaS

> **API apa yang diekspos & bagaimana agen berkomunikasi.** Dokumen ini membekukan kontrak API platform SparkMind AaaS: endpoint REST, request/response schema, autentikasi, rate limit, error code, dan kontrak I/O antar-role agen. Implementasi referensi: `src/index.tsx` (Hono di Cloudflare Workers). Bersifat operasional — sinkron dengan [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) (alur) & [05-STACK.md](./05-STACK.md) (bindings).

---

## 0. Konvensi Umum

| Atribut | Nilai |
|---|---|
| **Base URL (sandbox)** | `https://<sandbox>.sandbox.novita.ai` |
| **Base URL (produksi)** | `https://<project>.pages.dev` atau `https://sparkmind.web.id` |
| **Format** | JSON (request body & response) |
| **Auth** | Bearer token (JWT, magic link) — `Authorization: Bearer <token>` |
| **Rate limit** | 100 req/menit per-IP (WAF) + 50 task/jam per-klien (app-level) |
| **Versi** | `/api/v1/*` (versioning untuk breaking changes) |
| **CORS** | `app.use('/api/*', cors())` — origin dashboard saja di produksi |
| **Audit** | Setiap request kritis → `audit_log` table (append-only, [13-ZERO-TRUST.md](./13-ZERO-TRUST.md) §4.9) |

**Prinsip Zero Trust (wajib di setiap endpoint):**
- Verify explicitly: auth tiap request, tidak ada "trust internal"
- Least-privilege: cek `klien_id` ownership resource (IDOR defense — `WHERE klien_id = ?`)
- Parameterized query: semua D1 query pakai `bind()` (anti SQL injection)
- Input sanitize: batasi panjang (10k char), sanitize HTML

---

## 1. Endpoint Klien (Dashboard)

### POST `/api/v1/auth/magic-link`

Request magic link login (tanpa password — no credential leak surface).

**Request:**
```json
{ "email": "klien@example.com" }
```

**Response 200:**
```json
{ "ok": true, "message": "Magic link terkirim ke email" }
```

**Response 429:** rate limited (anti spam email).

**Alur:**
1. Cek email di D1 `klien` (atau auto-create trial)
2. Generate token JWT (exp 15 menit) → simpan KV `magic_<token>`
3. Resend kirim email dengan link `/auth?token=<jwt>`
4. Klien klik → verifikasi token → issue session JWT (exp 7 hari)

**Audit:** `event=auth_magic, actor=klien:<email>`

---

### POST `/api/v1/auth/verify`

Verifikasi magic link token → dapat session token.

**Request:**
```json
{ "token": "<jwt-dari-email>" }
```

**Response 200:**
```json
{ "ok": true, "session_token": "<jwt-7hari>", "klien": { "id": 1, "email": "...", "paket": "trial", "kuota": 5 } }
```

**Response 401:** token invalid/expired.

---

### GET `/api/v1/me`

Profil klien + saldo kuota (butuh auth).

**Headers:** `Authorization: Bearer <session_token>`

**Response 200:**
```json
{
  "klien": { "id": 1, "email": "klien@example.com", "nama": "Toko ABC", "paket": "starter", "kuota": 42 },
  "usage_bulan_ini": { "task_total": 8, "task_sukses": 7, "task_gagal": 1 }
}
```

---

### GET `/api/v1/tasks`

Riwayat task klien (paginated).

**Query:** `?status=done&limit=20&offset=0`

**Response 200:**
```json
{
  "tasks": [
    {
      "id": 123,
      "trace_id": "trc_abc123",
      "input_text": "Riset kompetitor untuk bisnis kopi spesialti",
      "role_assigned": "cmo",
      "status": "done",
      "token_used": 1240,
      "created_at": "2026-06-19T10:00:00Z",
      "completed_at": "2026-06-19T10:02:30Z"
    }
  ],
  "total": 8,
  "limit": 20,
  "offset": 0
}
```

**IDOR defense:** query `WHERE klien_id = ?` (klien_id dari JWT, bukan dari input).

---

### GET `/api/v1/tasks/:id/output`

Ambil output markdown task (render di dashboard).

**Response 200:**
```json
{
  "task_id": 123,
  "output_markdown": "# Riset Kompetitor\n\n## Competitor 1: Kopi Kenangan\n...",
  "artifacts": [{ "url": "/api/v1/tasks/123/artifact/report.pdf", "type": "pdf" }]
}
```

**Response 404:** task tidak milik klien (IDOR blocked).

---

## 2. Endpoint Task & Orchestrator

### POST `/api/v1/task`

Submit task natural-language → orchestrator routing.

**Headers:** `Authorization: Bearer <session_token>`

**Request:**
```json
{
  "input_text": "Buat laporan riset kompetitor untuk bisnis kopi spesialti di Bandung",
  "priority": "normal",
  "context": { "industri": "f&b", "lokasi": "bandung" }
}
```

**Response 202 (async — task queued):**
```json
{
  "task_id": 124,
  "trace_id": "trc_def456",
  "status": "queued",
  "role_predicted": "cmo",
  "estimated_completion": "2026-06-19T10:03:00Z",
  "poll_url": "/api/v1/tasks/124"
}
```

**Response 402:** kuota habis.
```json
{ "error": "kuota_habis", "message": "Sisa kuota 0. Top-up di /pricing", "topup_url": "/pricing" }
```

**Response 429:** rate limit task (50/jam).

**Alur (lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §2):**
1. Auth + cek kuota D1 (`SELECT kuota FROM klien WHERE id = ?`)
2. Buat `trace_id` (`crypto.randomUUID()`) → state Upstash Redis
3. Langfuse start trace
4. Routing node: classifier (OpenRouter) → `{role, subtasks[], needs_rag, needs_hitl}`
5. Insert D1 `task` (status=queued) + audit
6. Return 202 (klien poll status)
7. Async: role execute → evaluate → HITL (jika) → persist → notif

**Audit:** `event=task_submit, actor=klien:<id>, detail={task_id, role}`

---

### GET `/api/v1/tasks/:id/status`

Poll status task (klien dashboard, anti WebSocket).

**Response 200:**
```json
{
  "task_id": 124,
  "status": "running",
  "current_role": "squad-marketing",
  "progress_pct": 60,
  "hitl_required": false
}
```

**Status values:** `queued` | `running` | `hitl` | `done` | `failed`

---

### POST `/api/v1/tasks/:id/hitl/approve`

Klien approve output yang butuh HITL gate (customer-facing).

**Request:**
```json
{ "decision": "approve", "feedback": "" }
```

**Response 200:** `{ "ok": true, "status": "done" }`

**Response 200 (reject):** `{ "ok": true, "status": "running", "message": "Re-run dengan feedback" }`

**Audit:** `event=hitl, actor=klien:<id>, detail={task_id, decision}`

---

## 3. Endpoint Pembayaran & Kuota

### GET `/api/v1/pricing`

Daftar paket + link checkout Lemon Squeezy.

**Response 200:**
```json
{
  "paket": [
    { "nama": "trial", "harga": 0, "kuota": 5, "checkout_url": null },
    { "nama": "starter", "harga": 200000, "kuota": 50, "checkout_url": "https://lemonsqueezy.com/checkout/..." },
    { "nama": "growth", "harga": 750000, "kuota": 300, "checkout_url": "https://..." },
    { "nama": "scale", "harga": 2000000, "kuota": -1, "checkout_url": "https://..." }
  ]
}
```

---

### POST `/api/v1/webhook/lemon`

Webhook Lemon Squeezy (top-up kuota). **Signature validation WAJIB.**

**Headers:** `X-Signature: <hmac-sha256>`

**Request (raw body — verifikasi signature):**
```json
{
  "meta": { "event_name": "order_created", "custom_data": { "klien_id": 1 } },
  "data": { "id": "ord_abc", "attributes": { "total": 200000, "first_order_item": { "quantity": 1 } } }
}
```

**Response 200:** `{ "ok": true }` (idempotent — cek `lemon_order_id` UNIQUE)

**Response 401:** signature invalid (tolak — anti saldo palsu)

**Alur (lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §6):**
1. Verifikasi signature timing-safe (Web Crypto API HMAC-SHA256 — [13-ZERO-TRUST.md](./13-ZERO-TRUST.md) §4.2)
2. Cek `lemon_order_id` UNIQUE (idempotent — anti replay)
3. D1 INSERT `transaksi` (status=paid) + UPDATE `klien` SET kuota = kuota + N
4. Audit + Resend email "top-up berhasil"
5. Return 200

**Audit:** `event=payment, actor=lemon-webhook, detail={klien_id, order_id, kuota_added}`

**Critical:** signature validation timing-safe wajib. Tanpa ini = saldo gratis injection. Lihat [13-ZERO-TRUST.md](./13-ZERO-TRUST.md) §3.

---

## 4. Endpoint Internal Agen (Orchestrator → Role)

> Endpoint ini **internal** — tidak diekspos ke klien. Dipanggil orchestrator (LangGraph) ke role persona. Kontrak I/O antar-role.

### Kontrak I/O Role (Internal)

Setiap role menerima & mengembalikan kontrak terstruktur (bukan HTTP endpoint — in-process via LangGraph state):

**Input ke role (dari orchestrator):**
```json
{
  "trace_id": "trc_abc",
  "role": "cmo",
  "task_input": "Riset kompetitor kopi Bandung",
  "subtasks": ["fetch_competitors", "analyze_reviews", "synth_report"],
  "context": { "industri": "f&b", "lokasi": "bandung" },
  "rag_context": "<dokumen dari Vectorize+Rerank, jika needs_rag=true>",
  "hitl_required": false
}
```

**Output dari role (ke evaluator):**
```json
{
  "trace_id": "trc_abc",
  "role": "cmo",
  "output_markdown": "# Riset Kompetitor\n...",
  "claims": [{ "text": "Kopi Kenangan punya 50 outlet", "source": "jina://...", "rerank_score": 0.92 }],
  "hitl_flag": false,
  "tokens_used": 1240,
  "next_action": "evaluate"
}
```

**State channels LangGraph (lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §4):**
```js
const graphState = {
  messages: { value: (x, y) => x.concat(y), default: () => [] },
  traceId: { value: (x, y) => y, default: () => null },
  role: { value: (x, y) => y, default: () => null },
  ragContext: { value: (x, y) => y, default: () => null },
  output: { value: (x, y) => y, default: () => null },
  hitlRequired: { value: (x, y) => y, default: () => false },
};
```

---

## 5. Endpoint RAG & Tool (Agen → Eksternal)

### RAG Pipeline (internal, role → Vectorize + Cohere)

```
role butuh konteks
  → query generation (role buat query semantik)
  → Vectorize: env.SPARKMIND_VECTORIZE.query(vector, topK=10)
  → Cohere Rerank: POST rerank.cohere.com/v2/rerank
      body: { query, documents: top10, top_n: 1 }
  → context injection ke prompt role
  → reasoning (OpenRouter) dengan konteks ter-rerank
  → citation di output
```

Lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §5 untuk detail.

### Tool Calls (LangChain tools, per role)

| Role | Tool tersedia | Implementasi |
|---|---|---|
| CMO/Squad Marketing | `jina_reader` (fetch URL→md), `search_web` | LangChain tools via fetch() |
| CTO/Squad Engineering | `d1_query` (read-only), `kv_get` | Scoped per task |
| CFO/OpsFinance | `d1_query` (transaksi), `lemon_api` | HITL untuk write |
| Squad Sales-CS | `resend_email`, `wa_send` (via Claw) | HITL wajib outbound |
| Hermes | `vectorize_upsert`, `vectorize_query` | Internal |

---

## 6. Error Code Standar

| Code | Error | Arti | Aksi klien |
|---|---|---|---|
| 200 | — | Sukses | — |
| 202 | — | Accepted (async task) | Poll status |
| 400 | `bad_request` | Input invalid | Perbaiki input |
| 401 | `unauthorized` | Token invalid/expired | Re-login magic link |
| 402 | `kuota_habis` | Sisa kuota 0 | Top-up di /pricing |
| 403 | `forbidden` | Akses resource orang lain (IDOR blocked) | — (tidak mungkin fix) |
| 404 | `not_found` | Resource tidak ada | Cek ID |
| 409 | `conflict` | Duplikat (mis. webhook replay) | Idempotent — abaikan |
| 429 | `rate_limited` | Rate limit (IP/klien) | Tunggu + retry |
| 500 | `internal_error` | Server error | Retry 1x; lapor support |
| 503 | `upstream_down` | OpenRouter/Cohere/Jina down | Fallback/queue (sistem handle) |

**Format error response:**
```json
{ "error": "<code>", "message": "<human-readable ID>", "trace_id": "<untuk debug Langfuse>" }
```

---

## 7. Rate Limit Detail

| Endpoint | Limit | Scope | Implementasi |
|---|---|---|---|
| `/api/v1/auth/magic-link` | 3/menit | per-IP | WAF + app |
| `/api/v1/task` | 50/jam | per-klien | app-level (D1 count) |
| `/api/v1/webhook/lemon` | 100/menit | per-IP (Lemon Squeezy IP) | WAF whitelist |
| `/api/v1/*` (umum) | 100/menit | per-IP | Cloudflare WAF |
| `/api/v1/tasks/:id/status` (poll) | 60/menit | per-klien | app-level |

> Polling status: klien poll `/status` tiap 5 detik (bukan WebSocket — batas Pages). Untuk mengurangi beban, gunakan SSE jika didukung.

---

## 8. Webhook & Notifikasi Outbound

### Resend Email (via Claw, HITL untuk customer-facing)

| Trigger | Template | HITL |
|---|---|---|
| Magic link | `auth_magic_link` | Tidak (transaksional) |
| Task selesai | `task_done` | Tidak (transaksional) |
| Top-up berhasil | `payment_success` | Tidak (transaksional) |
| Newsletter/marketing | `marketing_*` | **Ya** (CMO + Founder approve) |

### WhatsApp Outbound (opsional Fase 4, Claw)

| Trigger | HITL |
|---|---|
| Sales outreach | **Ya** (batch approve Founder) |
| CS follow-up | Ya (Squad Sales-CS approve) |
| Notif task (opsional) | Tidak (transaksional, opt-in) |

Lihat `sovereign-claw-actuation` untuk gerbang eksekusi (7 langkah: precheck→budget→HITL→dry-run→execute→audit→confirm).

---

## 9. Health & Observability

### GET `/api/health`

Public health check (no auth).

**Response 200:**
```json
{
  "ok": true,
  "service": "sovereign-founder-canon-hub",
  "docs": 17,
  "frozen": "2026-06-19",
  "bindings": { "d1": "ok", "kv": "ok", "vectorize": "ok" }
}
```

### Langfuse Trace (async export)

Setiap task generate trace Langfuse (50k traces/bln free). Eksport asynchronous (tidak blok request utama). Lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §10 untuk sinyal yang dimonitor.

---

## 10. Versioning & Breaking Changes

- **v1** (sekarang): API stabil untuk MVP
- **Breaking changes** → bump `/api/v2/*` + deprecate v1 (6 bulan)
- **Non-breaking** (tambah field, endpoint) → tetap v1
- **Changelog** di `canon/CHANGELOG.md` (opsional, jika API publik untuk integrasi klien)

---

## 11. Open API Questions (Belum Final)

- [ ] SSE vs polling untuk status task (Q: SSE didukung Pages? — perlu tes)
- [ ] API publik untuk integrasi klien (Fase 4: webhook outbound ke sistem klien?)
- [ ] GraphQL vs REST (MVP: REST cukup; GraphQL jika klien butuh query fleksibel)
- [ ] API key untuk klien (vs JWT magic link) — Fase 4 jika integrasi B2B

> Item ini di-jawab saat Fase 4 (skala) + update dokumen ini.

---

*API spec ini dibekukan 2026-06-19 (Batch 2). Implementasi kode `src/index.tsx` wajib mengikuti kontrak ini, bukan sebaliknya. Perubahan endpoint = update dokumen + bump version + commit.*
