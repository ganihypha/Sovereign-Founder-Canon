# 08 — SPRINT · Perencanaan 2-Mingguan

> **Apa fokus 2 minggu ini.** Dokumen rolling — tiap sprint baru, arsip sprint lama ke bawah, sprint aktif di paling atas. Diambil dari [07-TODO.md](./07-TODO.md).

---

## Sprint Aktif: Sprint 0 → 1 — Validasi & Fondasi

| Atribut | Nilai |
|---|---|
| **Periode** | 2026-06-18 → 2026-07-01 (2 minggu) |
| **Tujuan sprint** | (a) Selesai Canon ✅ (b) Mulai validasi masalah (c) Setup infra fondasi |
| **Squad aktif** | Founder (HITL) + CTO + CPO + Co-Founder + Squad Engineering |
| **Risiko utama** | Validasi lambat → MVP tertunda; fokus bangun bukan wawancara |

---

## Goal Sprint

1. **Validasi:** Wawancara 5/10 calon klien; konfirmasi ≥3 dari 4 hipotesis masalah (P1-P4 di [02-PRD.md](./02-PRD.md))
2. **Keputusan:** Putuskan use-case MVP (Q.1) + deploy path (Q.5)
3. **Infra:** Repo GitHub setup + D1 migration + dashboard shell + orchestrator core
4. **Output:** Landing page live + Canon Hub live (browse canon docs)

---

## Task Aktif (diambil dari TODO)

| ID | Task | Role | Status | Hari |
|---|---|---|---|---|
| S1.1 | Validasi 3 hipotesis masalah (wawancara) | Founder (HITL) | 🔄 | 1-7 |
| S1.3 | Setup repo GitHub + commit Canon | CTO | ⏳ | 1-2 |
| S1.4 | Skema D1 migration | CFO+COO+CTO | ⏳ | 3-4 |
| S1.5 | Apply migration D1 local | Squad Eng | ⏳ | 4 |
| S1.6 | Auth magic link (Resend) | Squad Eng | ⏳ | 5-7 |
| S1.7 | Dashboard shell | Squad Product+Eng | ⏳ | 8-10 |
| S1.8 | Endpoint `/api/task` + orchestrator | CTO+Squad Eng | ⏳ | 8-12 |
| S1.9 | 5 persona playbook C-Suite | Co-Founder+C-Suite | ⏳ | 5-9 |
| S1.10 | Integrasi Langfuse | CTO | ⏳ | 11-12 |
| S1.11 | Integrasi Upstash Redis | CTO | ⏳ | 11-12 |
| Hub.1 | Bangun Canon Hub (browse canon docs) | Squad Eng | ⏳ | 3-7 |
| Hub.2 | Deploy Canon Hub (BYOK/hosted) | CTO | ⏳ | 13-14 |

---

## Definition of Done (Sprint Ini)

- [ ] 5 wawancara tercatat (log di [01-PING.md](./01-PING.md))
- [ ] Use-case MVP diputuskan (Q.1 ✅)
- [ ] Deploy path diputuskan (Q.5 ✅)
- [ ] Repo GitHub publik/privat dengan Canon committed
- [ ] D1 migration applied; `wrangler d1 execute` bisa query `klien` table
- [ ] Dashboard shell live di `localhost:3000` (responsive)
- [ ] `POST /api/task` terima input → return `{traceId, status:queued}`
- [ ] Langfuse menerima trace dari orchestrator
- [ ] Upstash Redis simpan & resume state session
- [ ] Canon Hub live (browse 15 dokumen canon)

---

## Risiko Sprint & Mitigasi

| Risiko | Prob | Mitigasi |
|---|---|---|
| Founder tergoda build, skip wawancara | Tinggi | Blok S2.1 depend on S1.1; CPO enforce |
| Free-tier setup ribet (5 vendor) | Sedang | CTO buat runbook setup per vendor; lakukan serial |
| LangGraph.js di Workers ada quirks | Sedang | Mulai dari template canon; cek `sovereign-langgraph-statemachine` |
| Wawancara tidak konfirmasi hipotesis | Sedang | Pivot ICP/PRD jika <3/4 konfirmasi (bukan denial) |

---

## Ceremonies Sprint

| Ceremony | Kapan | Pemimpin | Durasi |
|---|---|---|---|
| Sprint planning | Awal sprint | CPO + Co-Founder | 30 menit |
| Daily ping | Tiap pagi | COO | 15 menit |
| Mid-sprint check | Hari 7 | Co-Founder | 20 menit |
| Sprint review + retro | Akhir sprint | COO + Hermes | 30 menit |

---

## Metrik Sprint

| Metrik | Target | Cara Ukur |
|---|---|---|
| Wawancara selesai | 5 | Log |
| Task done | 8/12 | TODO status |
| Build error rate | <10% | CI log |
| Sprint velocity | baseline | task done count |

---

## Arsip Sprint (Rolling)

### Sprint 0 — Canon & Arsitektur (2026-06-18, 1 hari, ✅)

**Goal:** Bangun fondasi Canon Docs SSOT-first.
**Done:** 15 dokumen canon (00-14) + 2 repo referensi cloned + 18 skill sovereign di-load.
**Pelajaran (Hermes):** Sintesis 6 PDF + 4 txt + 2 repo + skill = Canon 1-sesi; struktur SSOT 2-digit urutan baca efektif untuk onboarding.

---

*Cara update: tiap sprint baru, salin bagian "Sprint Aktif" ke "Arsip Sprint", lalu isi sprint baru dari [07-TODO.md](./07-TODO.md). Commit `sprint: <n> planning`.*
