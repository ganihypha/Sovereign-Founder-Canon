# 12 — FEATURES · Daftar Fitur & Prioritas

> Daftar lengkap fitur produk dengan klasifikasi **MoSCoW** (Must/Should/Could/Won't) + fase rilis. Sumber tunggal untuk backlog fitur — sinkron dengan [07-TODO.md](./07-TODO.md).

---

## Legenda

| Kode | Arti | Fase |
|---|---|---|
| 🔴 Must | Wajib MVP, tanpa ini produk gagal | Fase 3 (MVP) |
| 🟡 Should | Penting, masuk setelah MVP stabil | Fase 4 awal |
| 🟢 Could | Nice-to-have, jika kapasitas ada | Fase 4+ |
| ⚪ Won't | Dikecualikan sekarang (non-goal) | N/A |

---

## Modul A — Dashboard Klien

| ID | Fitur | Prioritas | Dependensi |
|---|---|---|---|
| A1 | Login/email magic link (Resend) | 🔴 Must | D1 tabel `klien` |
| A2 | Tampilan saldo kuota + riwayat top-up | 🔴 Must | D1, Lemon Squeezy webhook |
| A3 | Riwayat task + status (queued/running/done/failed) | 🔴 Must | Langfuse trace |
| A4 | Submit task via form natural-language | 🔴 Must | Orchestrator endpoint |
| A5 | Lihat output task (markdown render) + download | 🔴 Must | R2/Artifacts storage |
| A6 | Grafik penggunaan kuota (Chart.js) | 🟡 Should | A2, A3 |
| A7 | Notifikasi email task selesai/gagal | 🟡 Should | Resend |
| A8 | Multi-proyek per klien | 🟢 Could | Isolasi konteks Vectorize |
| A9 | Mobile-responsive UI | 🔴 Must | Tailwind |

## Modul B — Orchestrator & Tim Agen

| ID | Fitur | Prioritas | Dependensi |
|---|---|---|---|
| B1 | Endpoint `/api/task` terima task natural-language | 🔴 Must | Workers |
| B2 | Orchestrator routing task → role (LangGraph state machine) | 🔴 Must | LangGraph.js, Upstash |
| B3 | 5 role C-Suite persona playbook terdefinisi | 🔴 Must | Template prompt (06-TEAM) |
| B4 | 1 use-case end-to-end (riset ATAU konten) | 🔴 Must | B2, B3, RAG pipeline |
| B5 | HITL gate: aksi customer-facing/payment/legal butuh approve | 🔴 Must | Dashboard approve UI |
| B6 | Audit log setiap langkah agen (Langfuse) | 🔴 Must | Langfuse SDK |
| B7 | Memory session (Upstash) resume task terinterupsi | 🔴 Must | Upstash Redis |
| B8 | RAG: Vectorize search + Cohere Rerank | 🔴 Must | Vectorize, Cohere |
| B9 | Ingesti URL/PDF → markdown (Jina Reader) | 🟡 Should | Jina API |
| B10 | Multi-agent swarm (CrewAI via HF Spaces) untuk task kompleks | 🟢 Could | sovereign-crewai-swarm |
| B11 | Dreaming: auto-ekstrak pelajaran tiap task | 🟢 Could | sovereign-memory-dreaming |

## Modul C — Kuota & Pembayaran

| ID | Fitur | Prioritas | Dependensi |
|---|---|---|---|
| C1 | Tabel D1: `klien`, `kuota`, `transaksi`, `task`, `audit` | 🔴 Must | D1 migration |
| C2 | Webhook Lemon Squeezy + signature validation | 🔴 Must | Lemon Squeezy |
| C3 | Auto-isi kuota saat pembayaran sukses | 🔴 Must | C1, C2 |
| C4 | Blokir task jika kuota habis + prompt top-up | 🔴 Must | C1, A2 |
| C5 | Halaman pricing + checkout Lemon Squeezy | 🔴 Must | Cloudflare Pages |
| C6 | Refund/cancel handling | 🟡 Should | Lemon Squeezy |
| C7 | Invoice PDF auto-generate | 🟢 Could | D1 data + PDF lib |

## Modul D — Keamanan & Zero Trust

| ID | Fitur | Prioritas | Dependensi |
|---|---|---|---|
| D1 | Secret via `wrangler secret put` (tidak di repo) | 🔴 Must | Wrangler |
| D2 | `.gitignore` blok `.dev.vars`, token, zip skill | 🔴 Must | Git |
| D3 | Rate limiting per klien (Cloudflare WAF) | 🔴 Must | WAF |
| D4 | Signature validation webhook (timing-safe) | 🔴 Must | C2 |
| D5 | Least-privilege: agen hanya akses KV key milik tasknya | 🟡 Should | KV scoping |
| D6 | Audit immutable log (append-only D1 table) | 🟡 Should | D1 |
| D7 | Sandbox kode agen tidak terpercaya (Dynamic Workers) | 🟢 Could | sovereign-zero-trust |
| D8 | PII redaction di log Langfuse | 🟡 Should | Langfuse config |

> Detail keamanan: [13-ZERO-TRUST.md](./13-ZERO-TRUST.md)

## Modul E — Konten & Growth (untuk founder sendiri)

| ID | Fitur | Prioritas | Dependensi |
|---|---|---|---|
| E1 | Landing page (hero, value prop, pricing, CTA) | 🔴 Must | Cloudflare Pages |
| E2 | Blog/docs untuk SEO (Canon Hub publik) | 🟡 Should | Hono serve canon/ |
| E3 | Lead capture (email waitlist → D1) | 🔴 Must | D1 |
| E4 | Analytics dasar (Cloudflare Analytics) | 🟡 Should | Native CF |
| E5 | Auto-jadwal konten media sosial | 🟢 Could | Claw actuation |

---

## Urutan Build (Dependency-aware)

```
Sprint 0: Canon + repo + landing skeleton (E1, E3)
Sprint 1: D1 skema (C1) + auth (A1) + dashboard shell (A2,A3,A9) + orchestrator core (B1,B2,B3,B6,B7)
Sprint 2: 1 use-case penuh (B4,B5,B8) + pembayaran (C2,C3,C4,C5) + output render (A5)
Sprint 3: Polish + Jina ingest (B9) + notif (A7) + keamanan (D1-D4)
Sprint 4+: Could/Should sesuai demand
```

---

## Metrik Fitur (setelah rilis)

| Fitur cluster | Metrik sukses | Target 30 hari post-launch |
|---|---|---|
| Submit task (A4/B1) | Task completion rate | ≥85% |
| Pembayaran (C2-C5) | Checkout → paid conversion | ≥40% trial→paid |
| RAG (B8) | Akurasi output (Cohere Rerank hit) | ≥90% relevan |
| HITL (B5) | Approve rate vs reject | Approve ≥80% |
| Retensi | Klien aktif mingguan | ≥60% |

---

*Setiap fitur yang masuk = tambah ke [07-TODO.md](./07-TODO.md) dengan ID sama. Saat selesai, tandai ✅ di kedua dokumen.*
