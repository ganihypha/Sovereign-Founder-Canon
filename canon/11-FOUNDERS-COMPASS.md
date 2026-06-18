# 11 — FOUNDERS-COMPASS · 4 Fase Startup AI-Native

> **Strategi: 4 fase startup di-remap untuk AaaS 2026.** Sumber kanonik: **The Founder's Playbook: Building an AI-Native Startup** (Anthropic, 2026-05-14, PDF-1). Tiap fase: tujuan, exit criteria, failure mode, latihan AI-powered.

---

## Premis (Anthropic, 2026)

> "AI is reshaping how startups are being built. Founders who've never written a line of code before are shipping production applications, reaching revenue before scaling headcount, and building tools to automate their most tedious workflows. The founder's role is shifting from **individual contributor to orchestrator**, allowing them to focus on the work only they can do."
>
> Playbook ini memetakan ulang 4 tahap inti siklus startup — **Idea, MVP, Launch, Scale** — untuk apa yang mungkin di 2026: dengan tujuan, exit criteria, failure mode umum, dan latihan AI-powered di tiap tahap.

---

## Fase 1 — IDEA (Validasi Masalah)

| Atribut | Detail |
|---|---|
| **Durasi** | Hari 1-7 |
| **Tujuan** | Validasi masalah nyata + willingness to pay, BUKAN polish ide |
| **Role aktif** | Founder (HITL) + CMO (riset) + CPO (sintesis) |
| **Output** | [02-PRD.md] dibekukan, ICP terdefinisi, use-case MVP terpilih |

### Aktivitas
1. **Cari masalah nyata** di industri yang Anda pahami (domain expertise = unfair advantage)
2. **Riset kompetitor via AI** — analisis ulasan buruk, gap pasar, tren (CMO + Jina Reader + OpenRouter)
3. **Wawancara 10 calon klien** — validasi: (a) masalah nyata? (b) sudah cari solusi? (c) mau bayar berapa?
4. **Sintesis** → update [02-PRD.md], putuskan use-case MVP (Q.1)

### Latihan AI-Powered
- **Competitive landscape synthesis**: feed 5 ulasan buruk kompetitor → AI sintesis gap
- **Customer discovery script**: AI bantu bikin script wawancara non-leading
- **ICP hypothesis generator**: dari domain Anda, AI bantu bikin 3 hipotesis ICP

### Exit Criteria
- [ ] ≥7/10 wawancara konfirmasi masalah (dari P1-P4 [02-PRD])
- [ ] ≥5 calon klien commit ke Starter (waitlist/pre-order) sebelum build
- [ ] Use-case MVP diputuskan (Q.1 ✅)
- [ ] [02-PRD.md] "Open Questions" kosong & dibekukan

### Failure Mode Umum
| Failure | Penyebab | Mitigasi |
|---|---|---|
| Build tanpa validasi | Founder tergoda coding | Blok S2.1 depend on S1.1; CPO enforce |
| Wawancara leading question | Validasi ide, bukan masalah | Script non-leading; AI review script |
| Confirmation bias | Hanya wawancara yang fit ide | Wawancara random; catat dissent |
| ICP terlalu luas | "Semua orang butuh" | Sempitkan: 1 industri, 1 ukuran tim |

---

## Fase 2 — MVP (Membangun Tim Agen + Produk)

| Atribut | Detail |
|---|---|
| **Durasi** | Hari 8-30 (tim agen 8-14, MVP 15-30) |
| **Tujuan** | Bangun 16 role agen + 1 fitur inti MVP + deploy |
| **Role aktif** | CTO (infra) + Co-Founder (tim agen) + Squad Engineering (build) |
| **Output** | MVP live di Cloudflare Pages, 1 transaksi sukses |

### Aktivitas — Fase 2a: Bangun Tim Agen (Hari 8-14)
1. Buat prompt template per role (16 file, struktur di [06-TEAM-AGENTS §7](./06-TEAM-AGENTS.md))
2. Setup LangGraph.js orchestrator + state machine (di Workers)
3. Tes routing akurasi (20 task dummy → role benar)
4. Integrasi RAG: Vectorize + Cohere Rerank
5. Setup audit Langfuse + session Upstash Redis

### Aktivitas — Fase 2b: Build MVP (Hari 15-30)
1. **Batasi fitur** — 1 use-case inti saja (aturan "one core feature")
2. **Desain cepat via AI** — v0.dev / Galileo AI untuk UI dalam menit
3. **Build** — dashboard + auth + pembayaran + 1 use-case end-to-end
4. **Deploy** — Cloudflare Pages (BYOK atau hosted, Q.5)
5. **Luncurkan** — Product Hunt, LinkedIn, grup founder (CMO + Claw HITL)

### Latihan AI-Powered
- **Scope guard**: AI review setiap PRD tambahan → "apakah ini scope creep?"
- **Architecture decision**: CTO agent bantu ADR + trade-off analysis
- **Test case generation**: AI generate edge case dari spec fitur
- **UI rapid proto**: v0.dev dari deskripsi natural-language → mockup

### Exit Criteria
- [ ] 16 role agen routing akurasi ≥90% (20 task dummy)
- [ ] MVP live di URL produksi; smoke test lulus
- [ ] 1 use-case end-to-end sukses rate ≥85%
- [ ] 1 transaksi sukses via Lemon Squeezy (webhook + D1 record)
- [ ] Error rate <5%; Langfuse trace lengkap
- [ ] HITL gate UI berfungsi

### Failure Mode Umum
| Failure | Penyebab | Mitigasi |
|---|---|---|
| Scope creep | "Tinggal tambah 1 fitur" | CPO tolak; "one core feature" non-negotiable |
| Over-engineering stack | Tambah komponen impulsif | Aturan Zenith [05-STACK]; rapat C-Suite |
| Multi-agent prematur | "Lebih agen = lebih baik" | Mulai single-agent; Anthropic anti-pattern |
| Perfect sebelum launch | Tunggu sempurna | "Luncurkan sebelum siap" — Founder's Playbook |
| Tidak deploy | Takut produksi | sovereign-cf-byok-deploy; smoke test dulu |

---

## Fase 3 — LAUNCH (Go-to-Market)

| Atribut | Detail |
|---|---|
| **Durasi** | Hari 31-60 |
| **Tujuan** | Akuisisi 10 paying klien + retensi + iterasi dari feedback |
| **Role aktif** | CMO (growth) + Squad Marketing + Squad Sales-CS + Founder (HITL) |
| **Output** | 10 klien berbayar, NPS ≥40, retention ≥60% |

### Aktivitas
1. **Distribusi konten** — CMO + Squad Marketing: blog SEO, social, kampanye
2. **Outbound sales** — Claw Actuation (HITL batch approve): LinkedIn, email
3. **Onboarding klien** — Squad Sales-CS: panduan, KB article, first-task assist
4. **Iterasi dari feedback** — CPO: prioritas backlog dari data usage + wawancara
5. **Community launch** — Product Hunt, grup founder, webinar

### Latihan AI-Powered
- **Content engine**: AI batch-generate 10 artikel SEO dari keyword research
- **Outbound personalization**: AI bantu personalisasi 50 outreach (bukan spam)
- **Feedback synthesis**: AI cluster feedback 50 klien → 5 tema prioritas
- **Churn prediction**: AI analisis usage pattern → flag klien risk churn

### Exit Criteria
- [ ] 10 klien berbayar (Starter+)
- [ ] MRR ≥$200
- [ ] NPS ≥40
- [ ] Retention 30-day ≥60%
- [ ] 5 fitur di-iterasi dari feedback (logged di [07-TODO])

### Failure Mode Umum
| Failure | Penyebab | Mitigasi |
|---|---|---|
| Tidak ada distribusi | "Build and they will come" | CMO + Claw aktif; launch ke komunitas |
| Spam outbound | Blast tanpa personalisasi | HITL gate Claw; personalize; opt-out |
| Ignorasi feedback | Founder tahu lebih baik | CPO weekly feedback synthesis |
| Churn tinggi | Onboarding buruk | Squad Sales-CS onboarding <10min |

---

## Fase 4 — SCALE (Otomatisasi & Ekspansi)

| Atribut | Detail |
|---|---|
| **Durasi** | Hari 61+ |
| **Tujuan** | Skala tanpa headcount: otomasi CS, konten, operasional |
| **Role aktif** | Semua (agen matang) + Founder (strategi) + Hermes (compound) |
| **Output** | MRR target, retention ≥60%, ekspansi use-case/industri |

### Aktivitas
1. **Chatbot CS AI 24/7** — Squad Sales-CS: auto-reply FAQ, eskalasi ke manusia
2. **Distribusi konten terjadwal** — Squad Marketing: kalender + auto-post
3. **Multi-klien tenancy** — CTO: isolasi Vectorize per-klien
4. **Dreaming & auto-ekstrak pelajaran** — Hermes: compound institutional knowledge
5. **Marketplace template prompt** — CPO + CMO: per-industri template
6. **Skala outbound** — Claw: batch HITL approve, rate limit, compliance

### Latihan AI-Powered
- **Dreaming engine**: Hermes auto-extract pelajaran → Vectorize → RAG next task
- **Marketplace curation**: AI bantu kurasi template per industri dari task sukses
- **Operational anomaly detection**: AI flag task anomali dari Langfuse pattern
- **Expansion ICP**: AI analisis klien sukses → karakteristik ICP ekspansi

### Exit Criteria
- [ ] MRR target tercapai (definisiin di [02-PRD] pas validasi)
- [ ] Retention 60-day ≥60%
- [ ] CS first-response <1h (agen + HITL eskalasi)
- [ ] Hermes compound: pelajaran retrieval relevan ≥85%
- [ ] ≥2 use-case baru dari demand tervalidasi

### Failure Mode Umum
| Failure | Penyebab | Mitigasi |
|---|---|---|
| Scale terlalu cepat | Hiring sebelum product-market fit | Tetap solo + agen; hire hanya saat agen overload |
| Kualitas turun saat skala | Agen tidak di-audit | Langfuse + Cohere Rerank + HITL sampling |
| Debt teknis menumpuk | AI code tanpa verify | sovereign-verify-rubric tiap PR; CTO review |
| Founder burnout | Skala = lebih banyak manual | Otomasi via agen; HITL hanya kritis |

---

## Maturity Model (Claude Cowork, PDF-6)

Di-ambil dari "Deploying Claude Across Your Organization" — 5 level adopsi:

| Level | Tahap | Ciri | Target AaaS |
|---|---|---|---|
| 1 | Experiment | Individu pakai AI ad-hoc | Founder solo pakai AI |
| 2 | Adopt | Tim mulai pakai terstruktur | 16 role agen terdefinisi |
| 3 | Scale | Workflow terstandar lintas tim | Orchestrator routing + SOP |
| 4 | Transform | Proses bisnis ter-redesain untuk AI | AaaS = produk itu sendiri |
| 5 | Compound | Knowledge institusional ter-encode | Hermes dreaming + Vectorize |

> AaaS Sovereign Founder langsung lompat ke Level 4-5 karena produk = agen terorkestrasi. Tapi internal founder journey tetap: Level 1→5.

---

## Prinsip Lintas-Fase (Anthropic)

1. **Validasi sebelum build** — wawancara dulu, kode kemudian
2. **Revenue before headcount** — capai revenue sebelum hiring (solo + agen)
3. **Orchestrator, bukan IC** — founder fokus "kerja yang hanya founder bisa"
4. **Mulai sederhana** — single-agent sebelum multi-agent; 1 fitur sebelum banyak
5. **Compound knowledge** — setiap pelajaran ke Hermes; tidak ulang kesalahan
6. **Transparency & audit** — Langfuse trace; HITL gate; klien tahu agen kerjakan apa
7. **Luncurkan sebelum siap** — MVP = minimal viable; perfect adalah musuh launch

---

## Keputusan Terkait Compass

| Keputusan | Fase | Pemutus | Status |
|---|---|---|---|
| Use-case MVP | Fase 1 exit | Founder (wawancara) | ⏳ Q.1 |
| Deploy path | Fase 2 | Founder | ⏳ Q.5 |
| Hire pertama | Fase 4 | Founder (saat agen overload) | N/A |
| Ekspansi use-case | Fase 4 | CPO (data demand) | N/A |
| Raise funding | Post-Fase 4 | Founder (opsional) | N/A |

---

*Compass ini dibekukan 2026-06-18. Exit criteria = sumber kebenaran untuk "sudah selesai fase X?". Update saat validasi mengubah target.*
