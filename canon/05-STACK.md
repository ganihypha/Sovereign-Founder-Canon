# 05 — STACK · Matriks Komponen Hybrid Cloudflare

> **Komponen apa & berapa biayanya.** Dokumen ini membekukan tumpukan teknologi (tech stack) — **titik puncak arsitektur agentic era**. Aturan Zenith: setelah ini, **jangan tambah komponen baru**; menambah = over-engineging yang memperlambat & merusak efisiensi free-tier.

---

## 1. Matriks Utama — "The Invincible Cloudflare Monolith"

| # | Kategori | Komponen | Binding/Var | Biaya Riil | Kuota Free | Peran dalam AaaS |
|---|---|---|---|---|---|---|
| 1 | Gerbang & Keamanan | Cloudflare Pages + DNS + Zero Trust | — | $0.00 | Bandwidth UNLIMITED | Hosting frontend + CDN + DDoS enterprise |
| 2 | Orkestrator Utama | Cloudflare Workers + LangGraph.js | — | $0.00 | 100k req/hari | Compute edge, pengganti n8n murni-kode |
| 3 | Memori Kilat & Status | Upstash Redis (Serverless HTTP SDK) | `UPSTASH_REDIS_REST_URL/TOKEN` | $0.00 | 10k cmd/hari | Session locker agen, sub-milidetik |
| 4 | Memori Jangka Panjang | Cloudflare Vectorize (Edge RAG) | `SPARKMIND_VECTORIZE` | $0.00 | 200k vektor | Pengetahuan korporat, 0ms RAG |
| 5 | Database Transaksi | Cloudflare D1 SQL | `SPARKMIND_D1` | $0.00 | 5GB storage | Kuota, saldo, riwayat, audit |
| 6 | Brankas Secret | Cloudflare KV | `SPARKMIND_KV` | $0.00 | 1k writes/hari, 100k reads/hari | Simpan API key terenkripsi |
| 7 | Hakim Halusinasi | Cohere Rerank API | `COHERE_API_KEY` | $0.00 | 1.000 kueri/bln | Rerank hasil Vectorize, jamin akurasi |
| 8 | Ingesti Data Luar | Jina AI Reader API | `JINA_API_KEY` | $0.00 | 100k token/bln | URL/PDF → Markdown bersih |
| 9 | Otak Makro | OpenRouter (DeepSeek R1 / Qwen Coder) | `OPENROUTER_API_KEY` | $0.00 | Free model tersedia | Model penalaran terkuat gratis |
| 10 | CCTV Monitor & Audit | Langfuse Cloud (async export) | `LANGFUSE_PUBLIC/SECRET_KEY` | $0.00 | 50k traces/bln | Audit log pemikiran & token agen |
| 11 | Otomatisasi Finansial | Lemon Squeezy (Merchant of Record) | webhook secret | $0.00/bln | Komisi saat jual | PPN/tax global, isi ulang kuota |
| 12 | Email Transaksional | Resend (via API) | `RESEND_API_KEY` | $0.00 | 3k email/bln | Notifikasi & magic link |

> **Total fixed cost: $0.00 / bulan.** Biaya variabel hanya: (a) token LLM di atas free, (b) komisi Lemon Squeezy (~5% + $0.50 per transaksi sukses). Pendapatan dari penjualan mendanai pertumbuhan — bootstrap, tanpa modal infra.

---

## 2. Arsitektur Layering (Tiga Lapis Stack Agentic)

Diwarisi dari pola kanonik Cloudflare (sumber: `08-patterns/02-stack-agentic.md`, blog resmi Cloudflare):

```
┌──────────────────────────────────────────────────────────┐
│ Lapisan 1 — FRAMEWORK (LangGraph.js + persona playbook)  │
│   Struktur proyek, konvensi, state machine, DX agen.     │
│   Deklaratif: deskripsikan APA yang agen tahu (model,     │
│   skills, instructions) → agen selesaikan tugas otonom.  │
├──────────────────────────────────────────────────────────┤
│ Lapisan 2 — HARNESS (Workers + LangGraph loop)            │
│   Loop agen: panggil tool → baca hasil → kelola konteks  │
│   → lanjut sampai tugas selesai. Bergantung platform      │
│   untuk state/storage/compute.                           │
├──────────────────────────────────────────────────────────┤
│ Lapisan 3 — RUNTIME / PLATFORM (Cloudflare)              │
│   Durable execution, bindings, storage (D1/KV/Vectorize/ │
│   R2), AI Gateway, Browser Run — tanpa ekspos kredensial.│
└──────────────────────────────────────────────────────────┘
```

**Mengapa 3 lapis:** setiap harness yang jalan di cloud hadapi masalah distributed system yang sama — agen terinterupsi (resume tanpa hilang konteks?), kode tidak terpercaya (aman?), tool butuh kredensial (bocor?). Harness tidak bisa solve sendiri; platform harus sediakan primitif. Cloudflare = lapisan bawah itu.

---

## 3. Peta Ketergantungan Komponen

```
                    ┌─────────────────────┐
                    │  Lemon Squeezy (11) │ ← webhook signature-validated
                    └──────────┬──────────┘
                               │ top-up kuota
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│  Cloudflare Pages (1) ── frontend + CDN + Zero Trust            │
│         │                                                       │
│         ▼  POST /api/task                                       │
│  Cloudflare Workers (2) ── LangGraph.js orchestrator            │
│         │                                                       │
│    ┌────┼────────────┬──────────────┬─────────────┐             │
│    ▼    ▼            ▼              ▼             ▼             │
│  Upstash  D1 (5)   Vectorize (4)   KV (6)      Langfuse (10)    │
│  (3)     kuota     RAG vektor     secret         audit trace    │
│  state   saldo                    API keys                     │
│    │                                                            │
│    ▼  jika butuh RAG akurat                                     │
│  Cohere Rerank (7) ← rerank hasil Vectorize                    │
│    │                                                            │
│    ▼  jika butuh data eksternal                                 │
│  Jina Reader (8) ← fetch URL/PDF → markdown                    │
│    │                                                            │
│    ▼  reasoning utama                                           │
│  OpenRouter (9) ← DeepSeek R1 / Qwen Coder                     │
│    │                                                            │
│    ▼  notifikasi                                                │
│  Resend (12) ← email hasil/status                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. wrangler.toml Manifest Final

> Paspor tunggal untuk menyatukan seluruh elemen ke jaringan edge Cloudflare dalam satu klik deploy.

```toml
name = "sparkmind-emperor-engine"
main = "index.js"
compatibility_date = "2026-06-19"

# 1. D1 SQL — pencatatan finansial & saldo kuota
[[d1_databases]]
binding = "SPARKMIND_D1"
database_name = "sparkmind_production_db"
database_id = "your-d1-database-uuid-here"

# 2. KV Storage — brankas token API
[[kv_namespaces]]
binding = "SPARKMIND_KV"
id = "your-kv-namespace-id-here"

# 3. Vectorize Index — memori otak jangka panjang (0ms RAG)
[[vectorize]]
binding = "SPARKMIND_VECTORIZE"
index_name = "sparkmind-knowledge-base"

# 4. Variabel lingkungan publik
[vars]
CLOUDFLARE_AI_GATEWAY_URL = "https://cloudflare.com"
UPSTASH_REDIS_REST_URL = "https://upstash.io"
LANGFUSE_PUBLIC_KEY = "pk-lf-your-public-key"

# [PENTING] Kunci rahasia via terminal (JANGAN commit):
# wrangler secret put UPSTASH_REDIS_REST_TOKEN
# wrangler secret put LANGFUSE_SECRET_KEY
# wrangler secret put COHERE_API_KEY
# wrangler secret put JINA_API_KEY
# wrangler secret put OPENROUTER_API_KEY
# wrangler secret put RESEND_API_KEY
# wrangler secret put LEMON_SQUEEZY_WEBHOOK_SECRET
```

> Sumber: sintesis dari `cloudflare.agntcc` + `xloudflare.stckl` referensi upload.

---

## 5. Justifikasi Komponen (Mengapa Ini, Bukan Yang Lain)

### Upstash Redis — bukan D1 untuk state session
LangGraph butuh tempat simpan "State" (status memori chat & langkah berpikir agen). D1 (SQL) **terlalu lambat** untuk chat real-time. Upstash SDK Redis serverless jalan native di Workers via protokol HTTP, latensi sub-milidetik. Jika agen gagal internet di tengah jalan, ia bisa **melanjutkan pemikiran terakhir** tanpa ulang dari nol. (sumber: `xloudflare.stckl` referensi)

### Cohere Rerank — bukan mentah Vectorize
Saat agen cari dokumen di Vectorize, database vektor sering kembalikan data kurang relevan (hanya kemiripan kata kunci). Cohere Rerank = **hakim pemotong halusinasi**: ambil hasil Vectorize, saring ulang pakai semantik tingkat tinggi, beri 1 dokumen terbaik 100% akurat untuk dikonsumsi model. Kuota 1.000 kueri/bln cukup untuk MVP. (sumber: `xloudflare.stckl`)

### Jina AI Reader — bukan fetch HTML mentah
Agar agen otonom (analisis situs kompetitor klien / baca PDF invoice), tidak bisa masukkan HTML mentah kotor ke prompt — boros token & cepat habis. Jina Reader ubah URL apa pun jadi Markdown bersih dalam milidetik via `fetch()` serverless. (sumber: `xloudflare.stckl`)

### OpenRouter — bukan OpenAI langsung
OpenRouter = aggregator model; akses **DeepSeek R1** (penalaran terkuat) & **Qwen Coder** (coding) gratis/cheap tanpa kartu kredit, dengan fallback multi-model. Hindari vendor lock-in & kendalikan biaya via AI Gateway Cloudflare.

### Lemon Squeezy — bukan Stripe langsung
Merchant of Record: tangani **PPV/tax global** (EU VAT, US sales tax) otomatis. Founder fokus produk, bukan compliance pajak 30+ negara. Komisi (~5%+$0.50) hanya saat transaksi sukses — sejalan dengan prinsip var-cost-only.

### Langfuse — bukan log manual
CCTV agent: trace setiap langkah pemikiran agen, hitung token, audit halusinasi. 50k traces/bln gratis, export asynchronous (tidak blok request utama). Esensial untuk debug "kenapa agen putuskan X".

---

## 6. Komponen yang SENGAJA TIDAK Dipakai (Non-Stack)

| Komponen | Alasan Dikecualikan |
|---|---|
| n8n / Make.com / Zapier | Diganti Workers + LangGraph.js (murni-kode, lebih cepat, hemat kuota) |
| Pinecone / Weaviate | Diganti Cloudflare Vectorize (native edge, 0ms, free 200k vektor) |
| Vercel / Netlify | Diganti Cloudflare Pages (bandwidth unlimited, DDoS enterprise, 1 vendor) |
| Supabase (DB) | Diganti D1 (native Workers binding, free 5GB) — *kecuali butuh auth kompleks, baru pertimbangkan* |
| OpenAI langsung | Diganti OpenRouter (multi-model, free DeepSeek, hindari lock-in) |
| Stripe | Diganti Lemon Squeezy (MoR tangani tax global) |
| Hugging Face Spaces (utama) | Opsional untuk CrewAI multi-agent Python (di luar edge) — skill `sovereign-crewai-swarm` |
| LangChain (penuh) | Ambil LangGraph.js saja (state machine); tool pakai LangChain tools selektif |

> Jika goda tambah komponen baru → **baca ulang Aturan Zenith di atas**. Setiap penambahan wajib lewat rapat C-Suite (`sovereign-team-boot`) dengan justifikasi "mengapa tidak bisa tanpa ini".

---

## 7. Batasan Platform (Constraint Realitas)

> Jujur soal batas (D-1 Truth-Lock) — ini bukan kelemahan, ini desain.

| Batas | Implikasi | Mitigasi |
|---|---|---|
| Workers CPU 10-30ms/req (free/paid) | Tidak untuk komputasi berat | Pecah task ke sub-request; offload ke HF Spaces (CrewAI) |
| Tanpa WebSocket server persisten | Tidak real-time chat server | Polling / SSE untuk update status |
| Tanpa `fs` module runtime | Tidak baca/tulis file lokal | Static via serveStatic; data via D1/R2/KV |
| 10MB Workers bundle (compressed) | Dependency harus ramping | LangGraph.js + Upstash SDK saja; hindari bloat |
| Free-tier quota | Traffic naik → perlu upgrade | Credit-aware monitor; pendapatan dana upgrade |

---

## 8. Status Komponen & Setup

| Komponen | Status Setup | Action Needed |
|---|---|---|
| Cloudflare Pages | ⏳ Belum | `wrangler pages project create` |
| Workers | ⏳ Belum | Deploy `index.js` |
| D1 | ⏳ Belum | `wrangler d1 create sparkmind_production_db` + migration |
| KV | ⏳ Belum | `wrangler kv:namespace create` |
| Vectorize | ⏳ Belum | `wrangler vectorize create sparkmind-knowledge-base` |
| Upstash | ⏳ Belum | Daftar upstash.io, dapatkan REST URL + token |
| Cohere | ⏳ Belum | Daftar cohere.com, dapatkan API key (trial) |
| Jina | ⏳ Belum | Daftar jina.ai, dapatkan API key |
| OpenRouter | ⏳ Belum | Daftar openrouter.ai, dapatkan API key |
| Langfuse | ⏳ Belum | Daftar langfuse.com (cloud) atau self-host |
| Lemon Squeezy | ⏳ Belum | Daftar lemonsqueezy.com, buat product + webhook |
| Resend | ⏳ Belum | Daftar resend.com, dapatkan API key |

> Semua secret via `wrangler secret put`. JANGAN pernah commit ke repo. Lihat [13-ZERO-TRUST.md](./13-ZERO-TRUST.md).

---

*Stack ini dibekukan 2026-06-18. Perubahan = rapat C-Suite + update dokumen + bump tanggal. Komponen 12-14 (HF Spaces, CrewAI, langchain-tools) opsional ekspansi — aktifkan hanya saat use-case membuktikan butuh.*
