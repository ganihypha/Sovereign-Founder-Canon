# 01 — PING · Heartbeat & Status Proyek

> **Fungsi:** Dokumen paling sering dibuka. Saat founder boot sesi, baca ini dulu untuk tahu "di mana kita hari ini". Update tiap sesi/sprint. Sumber tunggal untuk status real-time.

---

## Status Saat Ini

| Atribut | Nilai |
|---|---|
| **Tanggal update** | 2026-06-19 |
| **Fase startup** | Fase 0 — Canon & Arsitektur (pre-MVP); Batch 2 selesai |
| **Health** | 🟢 Fondasi + Operasional solid — Batch 1+2 frozen, skill doctrine siap |
| **Blocker** | Tidak ada — siap masuk Fase 1 (Idea/Validasi) + deploy Canon Hub |
| **Sprint aktif** | Sprint 0→1 — Batch 2 docs + skill.md + deploy CF + push GitHub (lihat [08-SPRINT.md](./08-SPRINT.md)) |
| **Akun LLM** | (isi: free/plus/pro via `gsk me`) → mode hemat aktif |
| **Canon Hub** | Build + deploy ke Cloudflare Pages (BYOK) — skill sovereign-cf-byok-deploy |

---

## Yang Sudah Selesai (Done)

- ✅ Clone 2 repo referensi kanonik: `Anthropic-Canon` (86 artikel) + `Cloudflare` (10-layer docs)
- ✅ Baca & sintesis 4 txt + 6 PDF enterprise + 18 skill sovereign
- ✅ Stack hybrid Cloudflare dikunci (10 komponen, biaya $0/bln) — lihat [05-STACK.md](./05-STACK.md)
- ✅ Tim agen AI didefinisikan (16 role, 5 lapis) — lihat [06-TEAM-AGENTS.md](./06-TEAM-AGENTS.md)
- ✅ Canon Docs SSOT-first ditulis (15 dokumen) — index di [00-SSOT.md](./00-SSOT.md)
- ✅ Arsitektur data & alur agen digambar — [04-ARCHITECTURE.md](./04-ARCHITECTURE.md)
- ✅ Workflow founder + 4 fase playbook di-remap — [09-PLAYBOOK.md](./09-PLAYBOOK.md), [11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md)
- ✅ **Batch 2 — Operasional selesai (2026-06-19):** RUNBOOKS per-fase (15), API-SPEC endpoint agen (16), PROMPT-TEMPLATES 16 role siap-pakai (17)
- ✅ Sovereign-Founder.Skill.md — doctrine skill master (system prompt GLM 5.2 / sovereign-Founder) tersedia

---

## Yang Sedang Berjalan (In Progress)

- 🔄 Validasi masalah & segmen pasar target (belum mulai — prioritas berikutnya)
- 🔄 Definisi ICP (Ideal Customer Profile) untuk AaaS
- 🔄 Canon Hub (web app untuk browse canon docs) — status: di-desain

---

## Prioritas Berikutnya (Next Up)

| Prioritas | Task | Role Pemilik | Estimasi |
|---|---|---|---|
| P0 | Validasi 3 hipotesis masalah via wawancara pengguna | Founder (HITL) + Co-Founder Agent | Hari 1-7 |
| P0 | Bangun MVP 1-fitur inti di stack hybrid | CTO + Squad Engineering | Hari 15-30 |
| P1 | Setup repo GitHub + CI deploy Cloudflare | CTO + `sovereign-github-push` | Sprint 1 |
| P1 | Skema D1: tabel `klien`, `kuota`, `transaksi`, `audit` | CFO + COO + CTO | Sprint 1 |
| P2 | Template prompt per role agen (16 file) | Co-Founder + C-Suite | Sprint 1 |
| P2 | Webhook Lemon Squeezy + signature validation | CFO + Squad OpsFinance | Sprint 2 |
| P3 | Integrasi Cohere Rerank + Jina Reader di pipeline RAG | CTO + Specialists | Sprint 2 |

> Daftar lengkap & dependency: [07-TODO.md](./07-TODO.md)

---

## Risk Register

| Risiko | Prob | Dampak | Mitigasi | Pemilik |
|---|---|---|---|---|
| Burnout solo founder | Sedang | Tinggi | 16 agen serap beban teknis; HITL hanya keputusan kritis | Founder |
| Halusinasi agen pada RAG | Sedang | Sedang | Cohere Rerank + Langfuse audit + HITL gate output customer-facing | CTO |
| API pihak ketiga downtime (OpenRouter) | Rendah | Tinggi | Upstash Redis session locker (resume pemikiran) + fallback model | CTO |
| Free-tier habis saat traffic naik | Rendah | Sedang | Credit-aware skill monitor kuota; Lemon Squeezy dana dari penjualan | CFO |
| Token bocor di repo publik | Rendah | Kritis | Zero Trust doctrine + `.gitignore` + secret via `wrangler secret put` | Specialists |

---

## Metrik Key (Baseline)

> Belum ada data produksi. Ini target setelah Fase 3 (MVP).

| Metrik | Target MVP | Target Skala | Saat Ini |
|---|---|---|---|
| Request/hari (Workers) | <100k | <100k (free) | 0 |
| Traces Langfuse/bln | <50k | <50k (free) | 0 |
| Rerank Cohere/bln | <1.000 | <1.000 (free) | 0 |
| Vektor Vectorize | <200k | <200k (free) | 0 |
| MRR (Monthly Recurring Revenue) | $100 | $5.000 | $0 |
| Customer wawancara | 10 | — | 0 |

---

## Catatan Founder (Riil, jujur)

> Ruang untuk founder mencatat pelajaran, observasi, keputusan ad-hoc. Tidak formal — ini log mentah. Pelajaran terstruktur disimpan ke Hermes (`sovereign-memory-dreaming`).

- 2026-06-18: Canon pertama selesai. Stack dikunci — **jangan tambah komponen lagi** (aturan Zenith). Fokus sekarang: validasi masalah, bukan polish arsitektur.
- 2026-06-18: Tim agen = role-switching, bukan proses paralel. Jujur soal batas platform (D-1 Truth-Lock). Hasil praktis tetap setara peran.

---

*Cara update: tiap sesi, edit bagian "Status Saat Ini" + geser item Done→In Progress→Next Up. Commit dengan pesan `ping: update <tanggal>`.*
