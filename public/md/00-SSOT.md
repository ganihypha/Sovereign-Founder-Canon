# 00 — SSOT · Single Source of Truth

> **Codename:** `SOVEREIGN-FOUNDER` — Canon Docs untuk arsitektur **Solo Founder + Full AI Team = Agent-as-a-Service (AaaS)** di atas **Stack Hybrid Cloudflare**.
> Dokumen ini adalah **paspor tunggal**: semua keputusan produk, arsitektur, stack, tim agen, eksekusi, dan referensi kanonik bertaut ke sini. Jika sebuah klaim tidak ada di Canon, klaim itu bukan keputusan resmi.

---

## 0. Identitas Proyek

| Atribut | Nilai |
|---|---|
| **Nama doktrin** | Sovereign Founder — Solo + Full AI Team |
| **Mode bisnis** | Agent-as-a-Service (AaaS) — klien bayar kuota, agen AI bekerja otonom |
| **Domain produksi** | `sparkmind.web.id` (placeholder, ganti sesuai milik Anda) |
| **Founder** | Solo (1 manusia) + AI Team (16 role agen) |
| **Filosofi inti** | **Founder + Mandor AI** — Anda konduktor orkestra, AI eksekutor teknis |
| **Prinsip biaya** | Fixed-cost `Rp 0.00 / bln` di free-tier premium (var-cost hanya saat transaksi sukses) |
| **Doctrine skill** | MASTER-ARCHITECT-PROMPT v5.0 + v7.0 + v8.0 OVERRIDE-LOCK · D-1 Truth-Lock |
| **Pemilik** | Reza Estes / Haidar Faras + Gyss (spousal 50/50) |
| **Tanggal冻结 Canon** | 2026-06-18 |

---

## 1. Tesis Inti (Satu Paragraf)

> Seorang **solo founder** di era agen AI tidak lagi bekerja sebagai pekerja teknis tunggal, melainkan **konduktor orkestra**: ia memegang visi produk, validasi masalah, dan keputusan strategis, lalu mendelegasikan penulisan kode, riset pasar, konten, operasional, dan layanan pelanggan ke **tim agen AI penuh** (16 role: Co-Founder → C-Suite → Squads → Specialists → Claw → Hermes). Seluruh tim agen ini berjalan di atas **stack hybrid Cloudflare monolitik** (Workers + LangGraph.js + Upstash Redis + Vectorize + D1 + Cohere Rerank + Jina Reader + OpenRouter + Langfuse + Lemon Squeezy) yang berbiaya `Rp 0.00/bulan` dan dijual sebagai **Agent-as-a-Service** ke pasar global.

---

## 2. Peta Canon (Index Dokumen)

Setiap dokumen = **satu lapisan keputusan**. Baca berurutan untuk onboarding; lompat langsung ke dokumen yang relevan saat operasional.

| # | Dokumen | Lapisan | Pertanyaan yang Dijawab | Status |
|---|---|---|---|---|
| 00 | **SSOT (ini)** | Meta | Apa sumber kebenaran tunggal? Index? | ✅ Frozen |
| 01 | [PING](./01-PING.md) | Status | Apa heartbeat proyek hari ini? | ✅ |
| 02 | [PRD](./02-PRD.md) | Produk | Apa yang dibangun & untuk siapa? | ✅ |
| 03 | [DESIGN](./03-DESIGN.md) | UX/UI | Bagaimana tampilan & alur pengguna? | ✅ |
| 04 | [ARCHITECTURE](./04-ARCHITECTURE.md) | Sistem | Bagaimana data & agen mengalir? | ✅ |
| 05 | [STACK](./05-STACK.md) | Infrastruktur | Komponen apa & berapa biayanya? | ✅ |
| 06 | [TEAM-AGENTS](./06-TEAM-AGENTS.md) | Organisasi | Siapa tim agen AI & siapa memutuskan? | ✅ |
| 07 | [TODO](./07-TODO.md) | Eksekusi | Apa yang harus dikerjakan? | ✅ |
| 08 | [SPRINT](./08-SPRINT.md) | Perencanaan | Apa fokus 2 minggu ini? | ✅ |
| 09 | [PLAYBOOK](./09-PLAYBOOK.md) | Metode | Bagaimana founder bekerja harian? | ✅ |
| 10 | [REFERENCES](./10-REFERENCES.md) | Kanonik | Sumber resmi apa yang jadi acuan? | ✅ |
| 11 | [FOUNDERS-COMPASS](./11-FOUNDERS-COMPASS.md) | Strategi | 4 fase startup (Idea→Scale) + AI | ✅ |
| 12 | [FEATURES](./12-FEATURES.md) | Produk | Fitur apa yang wajib vs nice-to-have? | ✅ |
| 13 | [ZERO-TRUST](./13-ZERO-TRUST.md) | Keamanan | Bagaimana amankan agen otonom? | ✅ |
| 14 | [GLOSSARY](./14-GLOSSARY.md) | Bahasa | Istilah teknis & singkatan | ✅ |
| 15 | [RUNBOOKS](./15-RUNBOOKS.md) | Operasional | Apa langkah operasional tiap fase? | ✅ Batch 2 |
| 16 | [API-SPEC](./16-API-SPEC.md) | Operasional | API apa yang diekspos & kontrak agen? | ✅ Batch 2 |
| 17 | [PROMPT-TEMPLATES](./17-PROMPT-TEMPLATES.md) | Operasional | Template prompt siap-pakai per role? | ✅ Batch 2 |

---

## 3. Prinsip Canonical (Aturan Menulis Dokumen)

Diwarisi dari **Cloudflare Canonical Docs** + **Anthropic Canon Archive** (2 repo referensi):

1. **Sumber asli diutamakan** — setiap klaim teknis merujuk URL sumber resmi (Anthropic/Cloudflare/dok PDF). Tidak ada opini tanpa rujukan.
2. **Content layering** — dari gambaran besar (SSOT) turun ke produk (PRD), sistem (ARCH), infra (STACK), organisasi (TEAM), eksekusi (TODO/SPRINT/PLAYBOOK), lalu referensi.
3. **Bahasa Indonesia** — ringkasan & narasi dalam Bahasa Indonesia; kutipan asli & istilah teknis dipertahankan dalam bahasa aslinya (mis. "Durable Objects", "Rerank").
4. **SSOT-first** — dokumen ini adalah sumber tunggal. Duplikasi antar-dokumen = pelanggaran. Jika butuh detail, taut ke dokumen lain, jangan salin.
5. **Credit-aware** — tulis padat & presisi, hindari pembengkakan yang boros konteks/kredit saat agen membaca.
6. **Verifikasi** — sumber dicantumkan agar pembaca bisa cross-check ke docs/blog resmi terbaru.
7. **PUBLIC-SAFE** — token, kredensial, dan bundle skill internal **tidak** masuk Canon publik; hanya arsitektur & keputusan.

---

## 4. Stack Hybrid (Ringkasan Eksekutif)

> Detail penuh: [05-STACK.md](./05-STACK.md) · Implementasi data: [04-ARCHITECTURE.md](./04-ARCHITECTURE.md)

| Kategori | Komponen | Biaya Riil | Peran dalam AaaS |
|---|---|---|---|
| Gerbang & Keamanan | Cloudflare Pages + DNS + Zero Trust | $0.00 | Bandwidth unlimited, DDoS enterprise |
| Orkestrator Utama | Cloudflare Workers + LangGraph.js | $0.00 | Pengganti n8n murni-kode, 100k req/hari |
| Memori Kilat & Status | Upstash Redis (Serverless HTTP SDK) | $0.00 | Session locker agen AI, sub-milidetik |
| Memori Jangka Panjang | Cloudflare Vectorize (Edge RAG) | $0.00 | 200k vektor pengetahuan korporat |
| Database Transaksi | Cloudflare D1 SQL | $0.00 | 5GB — kuota & saldo kredit klien |
| Hakim Halusinasi | Cohere Rerank API | $0.00 | 1.000 kueri/bln, jamin akurasi RAG |
| Ingesti Data Luar | Jina AI Reader API | $0.00 | URL/PDF → Markdown bersih |
| Otak Makro | OpenRouter (DeepSeek R1 / Qwen Coder) | $0.00 | Model penalaran terkuat gratis |
| CCTV Monitor & Audit | Langfuse Cloud (async export) | $0.00 | 50k traces/bln, audit pemikiran agen |
| Otomatisasi Finansial | Lemon Squeezy (Merchant of Record) | $0.00 | Komisi kecil hanya saat penjualan riil |

> **Aturan Zenith:** Stack ini sudah mencapai titik puncak arsitektur agentic era. **Menambah komponen baru = over-engineering** yang memperlambat sistem & merusak efisiensi free-tier. Kunci kunci: **bangun, jangan tambah.**

---

## 5. Tim Agen AI (Ringkasan Eksekutif)

> Detail penuh: [06-TEAM-AGENTS.md](./06-TEAM-AGENTS.md)

```
L0   Founder (Anda) — konduktor, visi, keputusan strategis, HITL
L0.5 Co-Founder Agent — chief-of-staff, memimpin rapat C-Suite
L1   Orchestrator — control plane, routing task ke role
L2   C-Suite (5) — CTO · CMO · CPO · CFO · COO
L3   Squads (5) — Engineering · Product · Marketing · Sales-CS · OpsFinance
L4   Specialists — legal, PDP, security, data
L5a  Claw Actuation — outbound (WA/email) [HITL gate]
L5b  Hermes Memory — ingatan korporat, pelajaran, dreaming
```

**Mode operasi (D-1 Truth-Lock):** Genspark AI Dev = 1 agent dalam 1 sesi. "Full team" = **role-switching terstruktur**: agen memerankan role yang tepat per task mengikuti kontrak Role → Mandate → I/O → KPI → HITL → Guardrails. Bukan 16 proses paralel, tapi 16 **persona playbook** yang dipanggil orchestrator sesuai routing. Hasil praktisnya setara: setiap keputusan dibuat dengan "topi" role yang benar, ter-audit, ter-gate.

**2 Pack Saling Melengkapi (composing skills, ala Anthropic):**
- **SOVEREIGN-SKILLS v5.0** = BAGAIMANA eksekusi (code→deploy→verify)
- **agentic-team v2.0** = SIAPA yang memutuskan (CTO/CFO/CMO/squad)

---

## 6. Workflow Eksekusi (Ringkasan)

> Detail penuh: [09-PLAYBOOK.md](./09-PLAYBOOK.md) · [08-SPRINT.md](./08-SPRINT.md)

**Siklus founder harian:**
1. **Boot** — `@sovereign-master-boot` load semua skill (1 kalimat)
2. **Ping** — baca [01-PING.md](./01-PING.md), cek heartbeat & prioritas
3. **Sprint** — baca [08-SPRINT.md](./08-SPRINT.md), ambil task fokus
4. **Route** — orchestrator pecah task → role bekerja (CTO/CPO/CMO/CFO/COO + squad)
5. **Verify** — [sovereign-verify-rubric] cek DoD sebelum commit
6. **Dream** — [sovereign-memory-dreaming] simpan pelajaran ke Hermes
7. **Deploy** — [sovereign-cf-byok-deploy] produksi Cloudflare
8. **Push** — [sovereign-github-push] version control

**4 Fase Startup (Founder's Playbook, di-remap untuk AaaS 2026):**
- **Fase 1 — Idea (Hari 1-7):** Validasi masalah, riset kompetitor via AI, wawancara pengguna
- **Fase 2 — Tim Agen (Hari 8-14):** Bangun 16 role agen, custom prompts/instruksi per peran
- **Fase 3 — MVP (Hari 15-30):** 1 fitur inti, desain cepat via AI, luncurkan ke komunitas
- **Fase 4 — Skala Otomatis:** Chatbot CS 24/7, distribusi konten terjadwal, skalakan AaaS

> Lihat [11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md) untuk exit criteria & failure mode tiap fase.

---

## 7. Sumber Kanonik (Ringkasan)

> Detail penuh: [10-REFERENCES.md](./10-REFERENCES.md)

Canon ini disintesis dari 3 lapis sumber:
1. **Anthropic-Canon (86 artikel/9 kategori)** — claude.com/blog, docs.anthropic.com, cookbook GitHub
2. **Cloudflare Canonical Docs (10-layer)** — developers.cloudflare.com, blog.cloudflare.com
3. **PDF Enterprise** — Founder's Playbook 2026, State of AI Agents Report 2026, Building Effective AI Agents (arch patterns), Zero Trust for AI Agents, Deploying Claude Cowork, Building AI Agents for Enterprise

Sumber paling kritis untuk arsitektur ini:
- **Founder's Playbook** → 4 fase startup AI-native
- **Building Effective AI Agents** → pola arsitektur agen (single/multi-agent, orchestrator-worker, evaluator-optimizer)
- **Zero Trust for AI Agents** → keamanan agen otonom
- **State of AI Agents 2026** → benchmark produksi & ROI
- **Deploying Claude Cowork** → maturity model 5 level adopsi

---

## 8. Konvensi Penamaan & Taut

- Dokumen diawali nomor 2-digit untuk urutan baca.
- Taut internal pakai path relatif: `[PRD](./02-PRD.md)`.
- Klaim teknis wajib diakhiri rujukan: `(sumber: docs.anthropic.com/...)` atau `[cXXXXX]`.
- Status per bagian: ✅ frozen · 🔄 draft · ⚠️ perlu validasi.
- Update Canon = commit + bump tanggal. Canon lama tetap di git history.

---

## 9. Cara Pakai Canon Ini

**Onboarding baru (founder/agen baru):** baca 00 → 02 → 04 → 05 → 06 → 09.
**Operasional harian:** buka 01 (PING) → 08 (SPRINT) → 07 (TODO).
**Keputusan arsitektur:** buka 04 (ARCH) → 05 (STACK) → 13 (ZERO-TRUST).
**Keputusan strategis:** buka 11 (COMPASS) → 02 (PRD) → 06 (TEAM).
**Riset mendalam:** buka 10 (REFERENCES) → lompat ke sumber asli.

---

## 10. Status Canon

| Batch | Cakupan | Status |
|---|---|---|
| Batch 1 — Fondasi | SSOT, PING, PRD, DESIGN, ARCH, STACK, TEAM, TODO, SPRINT, PLAYBOOK, REFERENCES, COMPASS, FEATURES, ZERO-TRUST, GLOSSARY | ✅ Selesai |
| Batch 2 — Operasional | RUNBOOKS (15), API-SPEC (16), PROMPT-TEMPLATES (17) | ✅ Selesai 2026-06-19 |
| Batch 3 — Skala | Metrik AaaS, playbook onboarding klien, runbook insiden | ⏳ Masa depan |

---

*Canon ini hidup di repo `webapp/canon/`. Setiap perubahan = commit git. Sumber kanonik eksternal (Anthropic-Canon, Cloudflare-canonic) tetap di repo referensi terpisah — Canon ini adalah **sintesis eksekutif**, bukan duplikasi.*
