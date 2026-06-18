# 14 — GLOSSARY · Glosarium Istilah

> **Istilah teknis & singkatan.** Referensi cepat untuk istilah yang dipakai di Canon. Di-urut alfabet. Istilah teknis dipertahankan dalam bahasa aslinya (sesuai Prinsip Canonical #3).

---

## A

| Istilah | Definisi |
|---|---|
| **AaaS** | Agent-as-a-Service — model bisnis menjual layanan agen AI terkelola sebagai langganan |
| **ADR** | Architecture Decision Record — dokumen keputusan arsitektur + rasional + trade-off |
| **AaaS Sovereign** | Varian AaaS: solo founder + tim agen AI penuh di stack hybrid Cloudflare berbiaya nol |
| **Agent (Agen AI)** | Sistem yang menalar, mengambil keputusan, bertindak otonom (vs generative AI yang hanya jawab pertanyaan) |
| **Agentic era** | Era di mana agen AI produksi (bukan hanya chat) menjadi infrastruktur enterprise |
| **AI Gateway** | Proksi Cloudflare untuk LLM: caching, rate limit, fallback multi-model, observability |
| **Audit log** | Catatan immutable (append-only) setiap event sistem untuk forensik & compliance |
| **Aturan Zenith** | Doktrin: stack hybrid sudah di titik puncak; menambah komponen = over-engineering yang dilarang |

## B

| Istilah | Definisi |
|---|---|
| **Binding** | Mekanisme Cloudflare menghubungkan Workers ke resource (D1, KV, Vectorize, R2) tanpa ekspos kredensial |
| **BYOK** | Bring Your Own Key — deploy pakai akun/key Cloudflare milik user sendiri (vs hosted) |

## C

| Istilah | Definisi |
|---|---|
| **Canon / Canonical** | Dokumen sumber kebenaran terstruktur, di-sintesis dari sumber resmi dengan atribusi |
| **Claw Actuation** | Role agen L5a: eksekusi outbound (WA/email/DM) — wajib HITL gate |
| **Cohere Rerank** | API yang meranking ulang hasil vector search secara semantik; "hakim halusinasi" |
| **Composing skills** | Pola Anthropic: gabung beberapa skill (BAGAIMANA + SIAPA) untuk kemampuan komposit |
| **Context injection** | Memasukkan konteks relevan (RAG, pelajaran, scope) ke prompt agen sebelum eksekusi |
| **Credit-aware** | Doktrin: monitor kuota LLM/free-tier; hindari boros; mode hemat |

## D

| Istilah | Definisi |
|---|---|
| **D-1 Truth-Lock** | Doktrin: jujur soal batas platform; tidak janji yang tidak bisa ditepati |
| **D1** | Cloudflare D1 — database SQL serverless, free 5GB, binding native ke Workers |
| **DoD** | Definition of Done — kriteria sebuah task dianggap selesai & terverifikasi |
| **Dreaming** | Proses Hermes: ekstrak pelajaran dari task selesai → simpan ke Vectorize untuk RAG next task |
| **Durable Execution** | Eksekusi yang tahan interupsi; bisa resume tanpa hilang konteks (Fibers/runFiber di Cloudflare) |

## E

| Istilah | Definisi |
|---|---|
| **Evaluator-optimizer** | Pola agen: output di-evaluate, jika belum baik loop balik dengan feedback (Cohere Rerank + HITL) |
| **Exit criteria** | Kriteria sebuah fase startup dianggap selesai (Compass) |

## F

| Istilah | Definisi |
|---|---|
| **Framework (stack agentic)** | Lapisan 1: struktur proyek, konvensi, DX agen (LangGraph.js + persona playbook) |
| **Free-tier premium** | Kuota gratis tanpa kartu kredit dari 10 vendor: Cloudflare, Upstash, Cohere, Jina, OpenRouter, Langfuse, Lemon Squeezy, Resend |

## G

| Istilah | Definisi |
|---|---|
| **God-Tier Stack** | Komponen ekspansi tingkat dewa: Upstash Redis + Cohere Rerank + Jina Reader (di-xloudflare.stckl) |

## H

| Istilah | Definisi |
|---|---|
| **Harness (stack agentic)** | Lapisan 2: loop agen yang panggil tool, baca hasil, kelola konteks (Workers + LangGraph loop) |
| **Hermes Memory** | Role agen L5b: ingatan korporat, simpan pelajaran, dreaming |
| **HITL** | Human-in-the-Loop — titik di mana manusia (founder/klien) wajib approve sebelum aksi kritis |
| **Hybrid stack** | Tumpukan teknologi multi-vendor yang terintegrasi (Cloudflare + Upstash + Cohere + Jina + OpenRouter + Langfuse + Lemon Squeezy) |

## I

| Istilah | Definisi |
|---|---|
| **ICP** | Ideal Customer Profile — profil klien ideal yang divalidasi via wawancara |
| **IDOR** | Insecure Direct Object Reference — celera akses resource orang lain via ID; mitigasi: cek ownership |
| **Ingesti** | Memasukkan data eksternal (URL/PDF) ke sistem agen via Jina Reader → markdown bersih |

## J

| Istilah | Definisi |
|---|---|
| **Jina AI Reader** | API yang ubah URL/PDF apa pun jadi Markdown bersih via fetch() serverless |

## K

| Istilah | Definisi |
|---|---|
| **KV** | Cloudflare KV — key-value store serverless; di AaaS: brankas secret API key |

## L

| Istilah | Definisi |
|---|---|
| **Langfuse** | Platform observability agen: trace, token count, audit pemikiran; free 50k traces/bln |
| **LangGraph.js** | Library state machine untuk orkestrasi agen di JavaScript (edge-compatible) |
| **LangChain tools** | Set tool yang bisa dipanggil agen (fetch, search, calc); dipakai selektif |
| **Lemon Squeezy** | Merchant of Record: tangani PPN/tax global; komisi hanya saat transaksi sukses |
| **Least-privilege** | Prinsip Zero Trust: agen hanya akses resource minimum yang dibutuhkan task-nya |
| **LESSONS.md** | File pelajaran terstruktur yang di-maintain Hermes ( dreaming output) |

## M

| Istilah | Definisi |
|---|---|
| **Mandor AI** | Metafora peran founder: konduktor orkestra, bukan pekerja teknis tunggal |
| **MoR** | Merchant of Record — pihak yang resmi jual & tangani tax (Lemon Squeezy) |
| **MoSCoW** | Metode prioritas: Must / Should / Could / Won't |
| **MRR** | Monthly Recurring Revenue — pendapatan berulang bulanan |

## N

| Istilah | Definisi |
|---|---|
| **n8n** | Tool automation visual; di AaaS diganti Workers + LangGraph.js (murni-kode, lebih cepat) |
| **Non-Negotiables (7)** | Doctrine guardrails: credit-aware, zero-trust, HITL critical, verify, memory, zenith, truth-lock |

## O

| Istilah | Definisi |
|---|---|
| **Orchestrator** | Role agen L1: control plane, pecah task → route ke role |
| **Orchestrator-worker** | Pola multi-agent: orchestrator bagi sub-task dinamis ke worker agen |
| **Over-engineering** | Rekayasa berlebihan; di AaaS = dosa (aturan Zenith) |

## P

| Istilah | Definisi |
|---|---|
| **PDP (UU)** | Undang-Undang Perlindungan Data Pribadi Indonesia |
| **Persona playbook** | Template prompt per role yang mendefinisikan identitas, mandate, guardrails (16 file) |
| **PII** | Personally Identifiable Information — data pribadi yang wajib di-redact di log |
| **Prompt caching** | Optimasi: cache prompt berulang untuk hemat token & latensi |
| **Prompt chaining** | Pola agen: task linear, output langkah N = input langkah N+1 |
| **Prompt injection** | Serangan: input berisi instruksi jahat ("ignore previous..."); mitigasi: sanitize + guard |

## R

| Istilah | Definisi |
|---|---|
| **RAG** | Retrieval-Augmented Generation — augmentasi prompt dengan konteks dari vector DB |
| **Resend** | API email transaksional; di AaaS: magic link + notifikasi |
| **Rerank** | Lapisan akurasi kedua setelah vector search; Cohere Rerank pilih 1 dokumen paling relevan |
| **Role-switching** | Mode operasi tim agen: 1 agent memerankan role tepat per task (bukan proses paralel) |
| **Runtime (stack agentic)** | Lapisan 3: compute/state/storage primitives (Cloudflare Agents SDK, bindings) |

## S

| Istilah | Definisi |
|---|---|
| **Session locker** | Upstash Redis: kunci memori chat/step agen agar tidak amnesia saat interupsi |
| **Signature validation** | Verifikasi webhook asli via HMAC; timing-safe compare (anti timing attack) |
| **SOVEREIGN-SKILLS v5.0** | Pack skill: BAGAIMANA eksekusi (code→deploy→verify) |
| **agentic-team v2.0** | Pack skill: SIAPA memutuskan (C-Suite/squad) |
| **Squad** | Tim eksekusi L3: Engineering, Product, Marketing, Sales-CS, OpsFinance |
| **SSOT** | Single Source of Truth — dokumen sumber kebenaran tunggal (00-SSOT.md) |
| **Stack hybrid** | Lihat Hybrid stack |

## T

| Istilah | Definisi |
|---|---|
| **Tenancy** | Model isolasi data per-klien (single vs multi-tenancy) |
| **Timing-safe compare** | Perbandingan string konstan-waktu; anti timing attack pada signature |

## U

| Istilah | Definisi |
|---|---|
| **Upstash Redis** | Redis serverless via HTTP; native Cloudflare Workers; session locker sub-milidetik |

## V

| Istilah | Definisi |
|---|---|
| **Vectorize** | Cloudflare vector DB; free 200k vektor; memori jangka panjang agen (RAG) |
| **Verifikasi (verify-rubric)** | Skill yang cek DoD sebelum commit/deploy |

## W

| Istilah | Definisi |
|---|---|
| **Workers** | Cloudflare Workers — compute edge serverless; 100k req/hari free |
| **wrangler.toml/jsonc** | File konfigurasi Cloudflare: binding D1/KV/Vectorize, secret, deploy |
| **Webhook** | HTTP callback dari pihak ketiga (Lemon Squeezy) ke endpoint kita; wajib signature validate |

## Z

| Istilah | Definisi |
|---|---|
| **Zero Trust** | Framework keamanan: never trust, always verify; untuk agen otonom (PDF-5) |
| **Zenith** | Titik puncak; "Aturan Zenith" = stack sudah puncak, jangan tambah komponen |

---

## Singkatan Role & Skill

| Singkatan | Role / Skill |
|---|---|
| CTO | Chief Technology Officer |
| CMO | Chief Marketing Officer |
| CPO | Chief Product Officer |
| CFO | Chief Financial Officer |
| COO | Chief Operating Officer |
| HITL | Human-in-the-Loop |
| MoR | Merchant of Record |
| ICP | Ideal Customer Profile |
| PDP | Perlindungan Data Pribadi |
| MoSCoW | Must/Should/Could/Won't |
| ADR | Architecture Decision Record |
| DoD | Definition of Done |
| MRR | Monthly Recurring Revenue |
| SSOT | Single Source of Truth |
| IDOR | Insecure Direct Object Reference |
| PII | Personally Identifiable Information |
| RAG | Retrieval-Augmented Generation |
| BYOK | Bring Your Own Key |

---

*Glosarium hidup. Istilah baru yang muncul di Canon = tambah ke sini + commit. Jangan pakai istilah di dokumen lain tanpa definisi di sini.*
