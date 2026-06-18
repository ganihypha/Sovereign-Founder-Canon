# 04 — ARCHITECTURE · Alur Data & Agen

> **Bagaimana data & agen mengalir.** Dokumen ini membekukan arsitektur runtime: dari request klien masuk, orchestrator routing, agen bekerja, sampai output + audit. Implementasi referensi: [05-STACK.md](./05-STACK.md) · Pola kanonik: Anthropic "Building Effective AI Agents" + Cloudflare "stack-agentic".

---

## 1. Pola Arsitektur yang Dipakai

Di-ambil dari **Anthropic — Building Effective AI Agents** (kanonik: 6 pola arsitektur produksi):

| Pola | Kapan Dipakai | Implementasi di AaaS |
|---|---|---|
| **Prompt chaining** | Task linear, langkah jelas | Use-case sederhana: 1 role, 2-3 langkah |
| **Routing** | Klasifikasi input → sub-workflow | Orchestrator: task → role mana (CTO/CMO/CFO...) |
| **Parallelization** | Bagi-bagi sub-task serentak | Riset kompetitor: 3 agen baca 3 kompetitor paralel |
| **Orchestrator-worker** | Task dinamis, sub-task tidak pasti | Task kompleks: orchestrator pecah → squad bekerja |
| **Evaluator-optimizer** | Output butuh verifikasi & iterasi | Cohere Rerank + HITL gate sebelum output final |

> **Prinsip Anthropic:** "Generative AI answers questions. AI agents solve problems." Agen = sistem yang menalar, mengambil keputusan, bertindak otonom. Mulai sederhana (prompt chaining), tambah kompleksitas hanya saat dibuktikan perlu. Hindari multi-agent prematur.

---

## 2. Diagram Alur End-to-End (1 Task Klien)

```
[Klien] submit task via dashboard (POST /api/task)
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│ 1. GATEWAY — Cloudflare Pages + Workers                      │
│    • Auth: validasi klien via D1 (email magic link)          │
│    • Rate limit: WAF per-klien                               │
│    • Kuota cek: D1 SELECT saldo WHERE klien_id               │
│    • Jika kuota <1 → 402 + prompt top-up                     │
└───────────────────────┬─────────────────────────────────────┘
                        │ kuota OK
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. ORCHESTRATOR — LangGraph.js state machine (di Workers)    │
│    • Buat traceId (crypto.randomUUID)                        │
│    • State init → Upstash Redis (session locker)             │
│    • Langfuse: start trace                                   │
│    • Routing node: klasifikasi task → role                   │
│      └─ natural language → OpenRouter (classifier)           │
│         → output: {role, subtasks[], needs_rag, needs_ingest}│
└───────────────────────┬─────────────────────────────────────┘
                        │ role terpilih
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. ROLE EXECUTION — persona playbook aktif                   │
│    Load prompt template role (dari KV / bundled)             │
│    ┌─ If needs_ingest: Jina Reader fetch URL/PDF → markdown  │
│    ├─ If needs_rag: Vectorize query → Cohere Rerank → top-1  │
│    ├─ Reasoning: OpenRouter (DeepSeek R1) dengan konteks     │
│    ├─ Tool calls (jika ada): via LangChain tools             │
│    └─ Setiap langkah → Langfuse trace + Upstash state update │
└───────────────────────┬─────────────────────────────────────┘
                        │ output draft
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. EVALUATOR — cek kualitas sebelum output                   │
│    • Halusinasi check: Cohere Rerank score pada claim utama  │
│    • HITL gate (jika customer-facing/payment/legal):         │
│      └─ pause → dashboard klien approve → resume             │
│    • Jika reject → loop balik ke role dgn feedback           │
└───────────────────────┬─────────────────────────────────────┘
                        │ approved
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. OUTPUT & PERSIST — simpan hasil                           │
│    • Simpan output markdown → R2 / D1 (task table)           │
│    • Kurangi kuota: D1 UPDATE kuota -1                       │
│    • Audit: D1 INSERT audit_log (immutable)                  │
│    • Notif: Resend email "task selesai"                      │
│    • Langfuse: end trace (status, token count, latency)      │
│    • Hermes: extract pelajaran → Vectorize (dreaming)        │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
[Klien] lihat output di dashboard / email
```

---

## 3. Skema Data (D1 SQL)

> Migration file: `migrations/0001_initial_schema.sql`

```sql
-- Klien & auth
CREATE TABLE klien (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  nama TEXT,
  paket TEXT DEFAULT 'trial',  -- trial/starter/growth/scale
  kuota INTEGER DEFAULT 5,      -- sisa task
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Transaksi pembayaran
CREATE TABLE transaksi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  klien_id INTEGER NOT NULL,
  lemon_order_id TEXT UNIQUE,
  jumlah_kuota INTEGER NOT NULL,
  nominal_cents INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',  -- pending/paid/refunded
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (klien_id) REFERENCES klien(id)
);

-- Task agen
CREATE TABLE task (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  klien_id INTEGER NOT NULL,
  trace_id TEXT UNIQUE NOT NULL,  -- Langfuse trace
  input_text TEXT NOT NULL,
  role_assigned TEXT,             -- cto/cmo/cfo/coo/cpo/squad-*
  status TEXT DEFAULT 'queued',   -- queued/running/hitl/done/failed
  output_markdown TEXT,
  token_used INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME,
  FOREIGN KEY (klien_id) REFERENCES klien(id)
);

-- Audit immutable (append-only)
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task_id INTEGER,
  event TEXT NOT NULL,            -- route/role_exec/rerank/hitl/approve/output
  detail TEXT,                    -- JSON
  actor TEXT,                     -- role agent / klien / system
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES task(id)
);

CREATE INDEX idx_task_klien ON task(klien_id);
CREATE INDEX idx_audit_task ON audit_log(task_id);
CREATE INDEX idx_transaksi_klien ON transaksi(klien_id);
```

---

## 4. State Machine LangGraph (Orchestrator)

```
            ┌──────────┐
   START ──►│  init    │── buat traceId, state → Upstash
            └────┬─────┘
                 ▼
            ┌──────────┐   klasifikasi via OpenRouter
            │  route   │── (natural language → role + subtasks)
            └────┬─────┘
                 │
       ┌─────────┼─────────┬─────────┬─────────┐
       ▼         ▼         ▼         ▼         ▼
    [CTO]     [CMO]     [CFO]     [COO]     [CPO]   ... role node
       │         │         │         │         │
       └─────────┴─────────┴─────────┴─────────┘
                 ▼
            ┌──────────┐
            │ evaluate │── Cohere Rerank + policy check
            └────┬─────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
   [HITL gate]       [auto-pass]
   (customer-facing     │
    /payment/legal)     │
        │               │
   approve/reject       │
        │               │
        └───────┬───────┘
                ▼
            ┌──────────┐
            │ persist  │── D1 update + audit + notif + Langfuse end
            └────┬─────┘
                 ▼
              END
```

**State channels (LangGraph):**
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

## 5. Alur RAG (Retrieval-Augmented Generation)

```
[role butuh konteks] 
   │
   ▼
1. Query generation — role buat query semantik dari task
   │
   ▼
2. Vectorize search — env.SPARKMIND_VECTORIZE.query(vector, topK=10)
   │  (return 10 dokumen mirip kata kunci — belum tentu relevan)
   ▼
3. Cohere Rerank — POST rerank.cohere.com/v2/rerank
   │  body: { query, documents: top10, top_n: 1 }
   │  (return 1 dokumen 100% relevan secara semantik)
   ▼
4. Context injection — dokumen terbaik disisipkan ke prompt role
   │
   ▼
5. Reasoning — OpenRouter generate dengan konteks ter-rerank
   │
   ▼
6. Citation — output sertakan rujukan ke sumber dokumen
```

> **Mengapa Rerank wajib:** Vectorize (cosine similarity) kembalikan kemiripan kata kunci, bukan relevansi semantik. Tanpa Rerank, agen bisa halusinasi dari dokumen salah. Rerank = lapisan akurasi kedua. (sumber: `xloudflare.stckl`)

---

## 6. Alur Pembayaran & Kuota

```
[Klien] klik "Top-up" di dashboard
   │
   ▼
[Lemon Squeezy] checkout page (hosted oleh MoR)
   │  (tangani PPN/tax global otomatis)
   ▼
[Pembayaran sukses] → Lemon Squeezy POST webhook ke /api/webhook/lemon
   │
   ▼
[Workers] signature validation (timing-safe compare dengan webhook secret)
   │  └─ Jika signature invalid → 401 (tolak, anti-injeksi saldo palsu)
   ▼
[D1] INSERT transaksi (status=paid) + UPDATE klien SET kuota = kuota + N
   │
   ▼
[audit_log] INSERT event='payment' (immutable)
   │
   ▼
[Resend] email "top-up berhasil, saldo: N task"
```

> **Keamanan kritikal:** webhook signature validation wajib timing-safe. Tanpa ini, peretas bisa suntik webhook palsu → saldo gratis. Lihat [13-ZERO-TRUST.md](./13-ZERO-TRUST.md).

---

## 7. Alur Memory & Dreaming (Hermes)

```
[task selesai]
   │
   ▼
[sovereign-memory-dreaming] ekstrak pelajaran:
   • Apa yang berfungsi? (success pattern)
   • Apa yang gagal & kenapa? (failure mode)
   • Pola input→output yang berulang?
   │
   ▼
[Vectorize] embed pelajaran → simpan ke index knowledge-base
   │  (jadi ingatan jangka panjang korporat)
   ▼
[Sesi berikutnya] RAG query pelajaran lama → agen tidak ulang kesalahan
```

> Filosofi (Anthropic "compounding AI advantage"): enterprise yang memimpin **mengkodekan pengetahuan institusional** ke sistem yang compound dari waktu ke waktu. Hermes = implementasi itu di skala solo founder.

---

## 8. Multi-Agent Swarm (opsional, task kompleks)

Untuk task yang **tidak bisa di edge** (butuh Python, berat, multi-agent paralel):

```
[Workers] task kompleks terdeteksi
   │
   ▼
[sovereign-crewai-swarm] spawn di Hugging Face Spaces (Docker)
   │  CrewAI = Komandan: bagi tugas ke agen spesifik
   │  LLM via LangChain ChatGroq (blazing fast)
   ▼
[FastAPI REST] expose endpoint → Workers panggil via fetch()
   │
   ▼
[hasil] kembali ke Workers → lanjut alur evaluate/persist
```

> Aktifkan hanya saat use-case membuktikan butuh (aturan Zenith). Default: single-agent LangGraph di edge cukup.

---

## 9. Error Handling & Resilience

| Skenario | Strategi |
|---|---|
| OpenRouter timeout/down | Fallback ke model cadangan di OpenRouter; retry 1x; lalu queue task |
| Upstash unreachable | State simpan sementara ke D1; resume saat Upstash kembali |
| Cohere Rerank quota habis | Degradasi: pakai top-1 Vectorize mentah + flag "akurasi tidak terjamin" |
| Jina Reader gagal fetch | Retry 1x; lalu minta klien upload file langsung |
| Worker CPU limit (30ms) | Pecah task jadi sub-request; atau offload ke HF Spaces |
| Webhook Lemon Squeezy duplikat | Cek `lemon_order_id` UNIQUE constraint → idempotent |
| Klien kuota negatif | D1 constraint + app-level guard; blok task baru |

---

## 10. Observability (Apa yang Dimonitor)

| Sinyal | Sumber | Aksi |
|---|---|---|
| Task success rate | Langfuse trace | <85% → alarm CTO |
| Token cost per task | Langfuse + OpenRouter header | >budget → credit-aware alert |
| Latency p95 task | Langfuse trace | >60s → optimasi CTO |
| Halusinasi rate | Cohere Rerank score + HITL reject | >10% → tuning RAG |
| Webhook failure | D1 transaksi status | Investigasi + retry |
| Free-tier quota usage | Cloudflare dashboard + Upstash | >80% → upgrade plan |

---

## 11. Skema Tenancy & Isolasi (Fase 4)

MVP: single knowledge-base Vectorize (semua klien share, tapi data task di D1 per `klien_id`).
Skala: **Vectorize index per-klien** atau namespace prefix (`klien_123_*`) untuk isolasi pengetahuan. Akses kontrol: role agen hanya query index milik klien task-nya.

---

*Arsitektur ini dibekukan 2026-06-18. Setiap perubahan alur = update diagram + commit + rapat C-Suite. Implementasi kode referensi di `src/` mengikuti dokumen ini, bukan sebaliknya.*
