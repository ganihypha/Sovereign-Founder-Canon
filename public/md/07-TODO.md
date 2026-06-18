# 07 — TODO · Backlog Eksekusi

> **Apa yang harus dikerjakan.** Daftar tugas dengan ID, pemilik role, dependensi, prioritas, status. Sinkron dengan [12-FEATURES.md](./12-FEATURES.md) (ID fitur sama). Sumber tunggal untuk backlog — sprint diambil dari sini.

---

## Legenda

| Status | Arti |
|---|---|
| ⏳ Pending | Belum mulai |
| 🔄 In Progress | Sedang dikerjakan |
| ✅ Done | Selesai & terverifikasi |
| 🚫 Blocked | Terhalang dependensi/keputusan |
| ⏸ Waiting | Tunggu HITL founder/klien |

| Prioritas | Arti |
|---|---|
| P0 | Blocker — sebelumnya semua |
| P1 | Sprint ini |
| P2 | Sprint depan |
| P3 | Backlog (saat kapasitas) |

---

## Sprint 0 — Canon & Setup (DONE ✅)

| ID | Task | Role | Status | Dep |
|---|---|---|---|---|
| S0.1 | Clone repo referensi (Anthropic-Canon + Cloudflare) | Founder | ✅ | — |
| S0.2 | Baca & sintesis 4 txt + 6 PDF + 18 skill | Founder | ✅ | S0.1 |
| S0.3 | Tulis 15 dokumen Canon SSOT | Founder + CPO | ✅ | S0.2 |
| S0.4 | Kunci stack hybrid (05-STACK) | CTO | ✅ | S0.2 |
| S0.5 | Definisi 16 role tim agen (06-TEAM) | Co-Founder | ✅ | S0.2 |

---

## Sprint 1 — Fondasi Produk & Infra

| ID | Task | Role | Prioritas | Status | Dep | Fitur |
|---|---|---|---|---|---|---|
| S1.1 | Validasi 3 hipotesis masalah (wawancara 10 klien) | Founder (HITL) | P0 | ⏳ | — | PRD |
| S1.2 | Putuskan use-case MVP (riset vs konten) | CPO (HITL) | P0 | ⏳ | S1.1 | B4 |
| S1.3 | Setup repo GitHub + `.gitignore` + commit Canon | CTO | P1 | ⏳ | — | — |
| S1.4 | Skema D1 migration (`klien`,`transaksi`,`task`,`audit_log`) | CFO+COO+CTO | P1 | ⏳ | — | C1 |
| S1.5 | Apply migration D1 local | Squad Eng | P1 | ⏳ | S1.4 | C1 |
| S1.6 | Auth magic link (Resend) | Squad Eng | P1 | ⏳ | S1.4 | A1 |
| S1.7 | Dashboard shell (saldo, task list, responsive) | Squad Product+Eng | P1 | ⏳ | S1.6 | A2,A3,A9 |
| S1.8 | Endpoint `/api/task` + orchestrator core (LangGraph) | CTO+Squad Eng | P1 | ⏳ | S1.4 | B1,B2 |
| S1.9 | 5 persona playbook C-Suite (prompt template) | Co-Founder+C-Suite | P1 | ⏳ | — | B3 |
| S1.10 | Integrasi Langfuse trace | CTO | P1 | ⏳ | S1.8 | B6 |
| S1.11 | Integrasi Upstash Redis session locker | CTO | P1 | ⏳ | S1.8 | B7 |

---

## Sprint 2 — Use-Case Inti & Pembayaran

| ID | Task | Role | Prioritas | Status | Dep | Fitur |
|---|---|---|---|---|---|---|
| S2.1 | Implementasi use-case MVP end-to-end | Squad Eng+role | P0 | ⏳ | S1.2,S1.8 | B4 |
| S2.2 | RAG pipeline: Vectorize + Cohere Rerank | CTO+Specialists | P0 | ⏳ | S1.8 | B8 |
| S2.3 | HITL gate UI (approve/reject) | Squad Product+Eng | P0 | ⏳ | S1.7 | B5 |
| S2.4 | Webhook Lemon Squeezy + signature validation | CFO+Squad OpsFin | P0 | ⏳ | S1.4 | C2 |
| S2.5 | Auto-isi kuota saat pembayaran sukses | Squad OpsFin | P0 | ⏳ | S2.4 | C3 |
| S2.6 | Blokir task jika kuota habis + prompt top-up | Squad Eng | P0 | ⏳ | S1.4 | C4 |
| S2.7 | Halaman pricing + checkout Lemon Squeezy | CMO+Squad Eng | P1 | ⏳ | S2.4 | C5 |
| S2.8 | Output render markdown + download | Squad Eng | P1 | ⏳ | S2.1 | A5 |
| S2.9 | Landing page (hero, value prop, CTA, pricing) | CMO+Squad Product | P1 | ⏳ | — | E1 |
| S2.10 | Lead capture (email waitlist → D1) | Squad Eng | P1 | ⏳ | S1.4 | E3 |

---

## Sprint 3 — Polish, Keamanan, Ingesti

| ID | Task | Role | Prioritas | Status | Dep | Fitur |
|---|---|---|---|---|---|---|
| S3.1 | Jina Reader integrasi (URL/PDF → markdown) | CTO+Specialists | P1 | ⏳ | S2.2 | B9 |
| S3.2 | Notifikasi email task selesai/gagal (Resend) | Squad Eng | P2 | ⏳ | S1.6 | A7 |
| S3.3 | Secret scan + zero-trust audit | Specialist-Security | P1 | ⏳ | — | D1,D2 |
| S3.4 | Rate limiting per klien (WAF) | CTO | P1 | ⏳ | — | D3 |
| S3.5 | PII redaction di Langfuse log | Specialists | P2 | ⏳ | S1.10 | D8 |
| S3.6 | Audit immutable log (append-only) | COO+CTO | P2 | ⏳ | S1.4 | D6 |
| S3.7 | Grafik usage kuota (Chart.js) | Squad Product | P2 | ⏳ | S1.7 | A6 |
| S3.8 | Deploy production (BYOK atau hosted) | CTO | P0 | ⏳ | S2.* | — |
| S3.9 | Smoke test production + fix | Squad Eng | P0 | ⏳ | S3.8 | — |
| S3.10 | Update PING dengan URL produksi | COO | P0 | ⏳ | S3.9 | — |

---

## Backlog (Fase 4 — Skala)

| ID | Task | Role | Prioritas | Fitur |
|---|---|---|---|---|
| B.1 | Multi-klien tenancy + isolasi Vectorize | CTO | P3 | F6,A8 |
| B.2 | Integrasi WhatsApp outbound (Claw, HITL) | CMO+Claw | P3 | F7 |
| B.3 | Dreaming & laporan pelajaran otomatis | Hermes | P3 | F8 |
| B.4 | Marketplace template prompt per industri | CPO+CMO | P3 | F9 |
| B.5 | Multi-agent swarm (CrewAI via HF Spaces) | CTO | P3 | B10 |
| B.6 | Refund/cancel handling Lemon Squeezy | CFO | P3 | C6 |
| B.7 | Invoice PDF auto-generate | Squad OpsFin | P3 | C7 |
| B.8 | Sandbox kode agen tidak terpercaya (Dynamic Workers) | CTO+Security | P3 | D7 |
| B.9 | Least-privilege KV scoping | CTO | P3 | D5 |
| B.10 | Auto-jadwal konten media sosial | Squad Marketing | P3 | E5 |

---

## Keputusan Tertunda (Butuh Founder/Wawancara)

| ID | Pertanyaan | Pemutus | Status |
|---|---|---|---|
| Q.1 | Use-case MVP: riset kompetitor atau konten SEO? | Founder (via wawancara) | ⏳ |
| Q.2 | Interaction model: task-based atau chat-based? | Founder (via wawancara) | ⏳ |
| Q.3 | Channel akuisisi utama: LinkedIn, Product Hunt, atau WA? | CMO + Founder | ⏳ |
| Q.4 | Brand final: "SparkMind" atau nama lain? | Founder | ⏳ |
| Q.5 | Deploy path: BYOK (akun CF sendiri) atau Genspark-hosted? | Founder | ⏳ |

> Q.5: 2 deploy skill tersedia — `cf-byok-deploy` (akun CF sendiri) atau `gsk-hosted-deploy` (hosted Genspark). Putuskan sebelum Sprint 3.

---

## Cara Pakai Backlog Ini

1. **Sprint planning (tiap 2 minggu):** CPO + Co-Founder ambil 5-8 task dari "Sprint N+1" → pindah ke sprint aktif di [08-SPRINT.md](./08-SPRINT.md)
2. **Daily:** ambil 1-3 task `In Progress`, kerjakan, tandai status
3. **Selesai:** verify via `sovereign-verify-rubric` → tandai ✅ → commit
4. **Blocked:** pindah ke 🚫 + catat di [01-PING.md](./01-PING.md) Risk Register
5. **Dependensi:** tidak boleh mulai task jika dep belum ✅

---

*Backlog hidup. Tambah task baru = assign ID + role + prioritas + commit. Jangan hapus task ✅ (untuk audit history).*
