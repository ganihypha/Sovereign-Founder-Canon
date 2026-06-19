# 15 — RUNBOOKS · Buku Panduan Operasional per-Fase

> **Apa langkah operasional konkret tiap fase.** Dokumen ini membekukan runbook eksekusi: prosedur step-by-step yang dapat diikuti founder/agen saat menjalankan aktivitas inti tiap fase startup. Bersifat operasional (cara kerja), bukan strategi (lihat [11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md) untuk strategi) atau metode harian (lihat [09-PLAYBOOK.md](./09-PLAYBOOK.md)). Setiap runbook = checklist terurut + DoD + role pemilik.

---

## 0. Konvensi Runbook

Setiap runbook memakai struktur konsisten:

```
RB-<fase>.<n> · <nama>
Pemilik role : <role agen + HITL bila ada>
Trigger      : <kapan dijalankan>
Prekondisi   : <apa yang harus true sebelum mulai>
Langkah      : 1) ... 2) ... (terurut, dapat diaudit)
DoD          : <Definition of Done — kriteria selesai>
Failure mode : <apa salah + cara recovery>
Audit        : <event ke audit_log / AUDIT-LOG.md>
```

DoD wajib dicek via `sovereign-verify-rubric` sebelum ditandai selesai. Setiap langkah kritis tercatat di `AUDIT-LOG.md` (append-only) — sinkron [13-ZERO-TRUST.md](./13-ZERO-TRUST.md).

---

## Fase 1 — IDEA (Validasi Masalah)

> Durasi: Hari 1-7 · Role aktif: Founder (HITL) + CMO (riset) + CPO (sintesis) · Tujuan: validasi masalah + willingness to pay.

### RB-1.1 · Riset Kompetitor via AI

| Atribut | Nilai |
|---|---|
| **Pemilik** | CMO → Squad Marketing (eksekusi) |
| **Trigger** | Founder minta landscape kompetitor untuk ICP hipotesis |
| **Prekondisi** | ICP hipotesis awal terdefinisi (≥1 industri, ≥1 ukuran tim) |

**Langkah:**
1. CMO buat daftar 5-10 kompetitor langsung/indirek untuk ICP hipotesis
2. Squad Marketing fetch ulasan buruk + halaman produk via **Jina Reader** (`r.jina.ai/<url>` → markdown bersih)
3. Feed ulasan buruk ke **OpenRouter** (DeepSeek R1) → sintesis: gap umum, keluhan berulang, fitur missing
4. CMO klasifikasi gap → tabel {kompetitor, gap, severity, peluang AaaS}
5. Sintesis posisi: di mana SparkMind bisa menang (white-space)
6. Simpan output ke `canon/research/competitor-landscape.md` + Hermes (pelajaran riset)

**DoD:**
- [ ] ≥5 kompetitor teranalisis (ulasan + halaman produk)
- [ ] ≥3 gap pasar teridentifikasi dengan severity
- [ ] 1 posisi white-space SparkMind terdefinisi
- [ ] Output dirujuk saat update [02-PRD.md](./02-PRD.md)

**Failure mode:** Jina Reader gagal fetch (anti-bot) → retry 1x; lalu fetch manual via browser; catat di LESSONS. Kompetitor terlalu sedikit → broadkan kategori industri.

**Audit:** `event=research, actor=cmo, detail={competitors:[...], gaps:[...]}`

---

### RB-1.2 · Wawancara Calon Klien (Validasi Masalah)

| Atribut | Nilai |
|---|---|
| **Pemilik** | Founder (HITL — manusia wajib) |
| **Trigger** | Riset kompetitor selesai (RB-1.1) |
| **Prekondisi** | Script wawancara non-leading tersedia; daftar 10 calon klien ICP |

**Langkah:**
1. CPO + AI generate script wawancara **non-leading** (validasi masalah, bukan ide):
   - "Ceritakan terakhir kali Anda menghadapi [masalah hipotesis]?"
   - "Apa yang Anda lakukan saat itu? Berapa lama?"
   - "Sudah cari solusi? Yang mana? Kenapa tidak cocok?"
   - "Kalau ada [solusi], mau bayar berapa per bulan?"
2. Founder lakukan wawancara (30-45 menit each) — **rekam dengan izin**
3. Transkrip via Whisper/OpenRouter → feed ke AI untuk sintesis tema
4. CPO klasifikasi jawaban per hipotesis P1-P4 ([02-PRD.md](./02-PRD.md) §2)
5. Hitung: berapa dari 10 konfirmasi tiap P? Catat **dissent** (yang menyangkal)
6. Update [02-PRD.md](./02-PRD.md) "Open Questions" + [01-PING.md](./01-PING.md)

**DoD:**
- [ ] 10 wawancara selesai (bukan 9, bukan 8 — quota keras)
- [ ] ≥7/10 konfirmasi ≥1 masalah dari P1-P4
- [ ] ≥5 commit ke Starter (waitlist/pre-order) sebelum build
- [ ] Dissent tercatat (tidak dibuang — anti confirmation bias)

**Failure mode:** Leading question (validasi ide) → AI review script sebelum wawancara; Founder baca ulang tiap pertanyaan. Hanya wawancara yang fit ide → random sample; catat yang menolak.

**Audit:** `event=interview, actor=founder, detail={n:10, confirmed:[P1,P3], dissent:[...]}`

---

### RB-1.3 · Sintesis & Bekukan PRD

| Atribut | Nilai |
|---|---|
| **Pemilik** | CPO + Co-Founder (fasilitasi) |
| **Trigger** | Wawancara selesai (RB-1.2) |
| **Prekondisi** | Data wawancara tersedia; riset kompetitor tersedia |

**Langkah:**
1. Co-Founder kumpulkan posisi C-Suite: CPO (fitur), CMO (positioning), CFO (harga), CTO (feasibility)
2. Putuskan use-case MVP (Q.1): "Riset kompetitor + laporan" ATAU "Konten SEO batch" — berdasarkan demand wawancara
3. CPO update [02-PRD.md](./02-PRD.md): kosongkan "Open Questions", bekukan hipotesis jadi keputusan
4. Founder approve pembekuan (HITL)
5. Commit git: `docs: freeze PRD post-validation (Fase 1 exit)`
6. Hermes simpan pelajaran validasi → Vectorize

**DoD:**
- [ ] "Open Questions" di [02-PRD.md](./02-PRD.md) kosong
- [ ] Use-case MVP diputuskan (Q.1 ✅)
- [ ] ICP tersempit (1 industri, 1 ukuran tim)
- [ ] Founder sign-off pembekuan

**Failure mode:** ICP terlalu luas ("semua orang butuh") → sempitkan paksa; CPO tolak hipotesis "everyone". PRD belum siap dibekukan → tunda 3 hari, wawancara tambahan.

**Audit:** `event=prd_freeze, actor=founder+cpo, detail={use_case_mvp, icp}`

---

## Fase 2 — MVP (Tim Agen + Produk)

> Durasi: Hari 8-30 · Role aktif: CTO (infra) + Co-Founder (tim agen) + Squad Engineering (build) · Tujuan: 16 role agen + 1 fitur inti + deploy.

### RB-2.1 · Bangun 16 Role Agen (Prompt Template)

| Atribut | Nilai |
|---|---|
| **Pemilik** | Co-Founder + C-Suite (kontrak) + CTO (integrasi LangGraph) |
| **Trigger** | PRD dibekukan (Fase 1 exit) |
| **Prekondisi** | [17-PROMPT-TEMPLATES.md](./17-PROMPT-TEMPLATES.md) tersedia |

**Langkah:**
1. Co-Founder + C-Suite tulis kontrak 16 role (Mandate → I/O → KPI → HITL → Guardrails) — sudah di [06-TEAM-AGENTS.md](./06-TEAM-AGENTS.md)
2. Generate prompt template per role mengikuti struktur di [17-PROMPT-TEMPLATES.md](./17-PROMPT-TEMPLATES.md)
3. CTO simpan template ke KV binding `SPARKMIND_KV` (key: `prompt_<role>`) atau bundle di Workers
4. Setup LangGraph.js state machine orchestrator (lihat [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §4)
5. Tes routing akurasi: 20 task dummy → role benar (target ≥90%)
6. Iterasi template sampai routing akurasi tercapai

**DoD:**
- [ ] 16 prompt template tergenerate & tersimpan
- [ ] LangGraph orchestrator jalan di Workers (local dev)
- [ ] Routing akurasi ≥90% di 20 task dummy
- [ ] Audit Langfuse trace setiap routing

**Failure mode:** Routing akurasi <90% → tuning classifier prompt; tambah example di template; iterasi. Template konflik antar-role → bedakan "Decision Authority" jelas per template.

**Audit:** `event=team_build, actor=cto+cofounder, detail={roles:16, routing_acc:0.92}`

---

### RB-2.2 · Setup Infra Cloudflare (D1 + KV + Vectorize + Secret)

| Atribut | Nilai |
|---|---|
| **Pemilik** | CTO → Squad Engineering |
| **Trigger** | Setelah RB-2.1 selesai |
| **Prekondisi** | Akun Cloudflare; API token via Deploy panel (BYOK) |

**Langkah:**
1. CTO jalankan `sovereign-cf-byok-deploy` → `setup_cloudflare_api_key`
2. Buat D1: `npx wrangler d1 create sparkmind-production-db` → copy `database_id` ke `wrangler.jsonc`
3. Buat KV: `npx wrangler kv:namespace create SPARKMIND_KV` → copy id
4. Buat Vectorize: `npx wrangler vectorize create sparkmind-knowledge-base` → binding
5. Apply migration: `npx wrangler d1 migrations apply sparkmind-production-db --local` lalu `--remote`
6. Set secret: `npx wrangler secret put UPSTASH_REDIS_REST_TOKEN` (dan 7 secret lain — lihat [05-STACK.md](./05-STACK.md) §4)
7. Verifikasi: `npx wrangler d1 execute sparkmind-production-db --command="SELECT COUNT(*) FROM klien"`

**DoD:**
- [ ] D1, KV, Vectorize tercreate di akun Cloudflare user
- [ ] Migration applied (local + remote)
- [ ] 8 secret ter-set via `wrangler secret put` (tidak ada di repo)
- [ ] `.gitignore` blok `.dev.vars`, `*.env`, `*.zip`
- [ ] Smoke query D1 sukses

**Failure mode:** Secret bocor di commit → `git reset` + force push hapus + rotate secret (lihat [13-ZERO-TRUST.md](./13-ZERO-TRUST.md) §7). Vectorize belum available di region → cek compatibility_date.

**Audit:** `event=infra_setup, actor=cto, detail={d1:created, kv:created, vectorize:created, secrets:8}`

---

### RB-2.3 · Build 1 Use-Case End-to-End

| Atribut | Nilai |
|---|---|
| **Pemilik** | CPO (scope) + Squad Engineering (build) + role terkait (eksekusi agen) |
| **Trigger** | Infra ready (RB-2.2) + use-case MVP dipilih (RB-1.3) |
| **Prekondisi** | 1 use-case terpilih; tidak ada scope creep |

**Langkah:**
1. CPO tulis spec use-case (input → output → role aktif → DoD agen)
2. CTO tulis tech spec (endpoint, binding, state machine branch)
3. Squad Engineering build:
   - Endpoint `/api/task` (POST natural-language) — lihat [16-API-SPEC.md](./16-API-SPEC.md)
   - Orchestrator routing ke role terkait use-case
   - RAG pipeline: Vectorize + Cohere Rerank (jika butuh konteks)
   - HITL gate UI (jika output customer-facing)
   - Output render markdown di dashboard
4. Build dashboard klien: login magic link, saldo kuota, riwayat task, submit form
5. Build pembayaran: Lemon Squeezy checkout + webhook signature validation
6. Tes end-to-end di local (PM2 + wrangler pages dev)
7. `sovereign-verify-rubric` cek DoD sebelum deploy

**DoD:**
- [ ] 1 use-case berfungsi end-to-end di local (submit → route → execute → output)
- [ ] Pembayaran webhook signature validation aktif (timing-safe)
- [ ] HITL gate UI berfungsi (approve/reject)
- [ ] Error rate <5% di 20 tes dummy
- [ ] Langfuse trace lengkap setiap langkah

**Failure mode:** Scope creep ("tinggal tambah 1 fitur") → CPO tolak; "one core feature" non-negotiable ([11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md)). Webhook tidak validasi → wajib timing-safe; tidak deploy tanpa ini.

**Audit:** `event=mvp_build, actor=squad-eng, detail={use_case, tests_pass:20/20}`

---

### RB-2.4 · Deploy MVP ke Cloudflare Pages

| Atribut | Nilai |
|---|---|
| **Pemilik** | CTO (HITL deploy production) |
| **Trigger** | Build lulus verify (RB-2.3) |
| **Prekondisi** | Smoke test local lulus; secret ter-set; migration applied remote |

**Langkah:**
1. CTO jalankan `sovereign-cf-byok-deploy` (full workflow skill)
2. Build: `cd /home/user/webapp && npm run build`
3. Pages project create: `npx wrangler pages project create sovereign-founder-canon`
4. Deploy: `npx wrangler pages deploy dist --project-name sovereign-founder-canon`
5. Apply migration production: `npx wrangler d1 migrations apply sparkmind-production-db`
6. Set secret production (ulangi untuk 8 secret)
7. (Opsional) Custom domain: `sparkmind.web.id` via Cloudflare DNS
8. Smoke test production URL: `curl https://<project>.pages.dev/api/health`
9. Update [01-PING.md](./01-PING.md) dengan URL produksi

**DoD:**
- [ ] MVP live di URL produksi `*.pages.dev` (atau custom domain)
- [ ] Smoke test production lulus (`/api/health` + manual click dashboard)
- [ ] D1 production ter-migrate (query sukses)
- [ ] 8 secret production ter-set
- [ ] [01-PING.md](./01-PING.md) update URL produksi

**Failure mode:** Build gagal → cek vite.config.ts + dependency; `npm audit`. Deploy 401 → token expired; re-`setup_cloudflare_api_key`. D1 migration conflict → `npx wrangler d1 migrations list` + resolve.

**Audit:** `event=deploy_prod, actor=cto, detail={url, d1_migrated, secrets:8}`

---

## Fase 3 — LAUNCH (Go-to-Market)

> Durasi: Hari 31-60 · Role aktif: CMO (growth) + Squad Marketing + Squad Sales-CS + Founder (HITL) · Tujuan: 10 paying klien + retensi + iterasi.

### RB-3.1 · Distribusi Konten Organik (SEO + Social)

| Atribut | Nilai |
|---|---|
| **Pemilik** | CMO → Squad Marketing |
| **Trigger** | MVP live (Fase 2 exit) |
| **Prekondisi** | Landing page live; blog/Canon Hub publik |

**Langkah:**
1. CMO buat content calendar (mingguan): 3 artikel SEO + 5 social post/minggu
2. Squad Marketing riset keyword (Bahasa, intent UMKM): via AI + Google Trends ID
3. Batch-generate draft artikel via AI (OpenRouter) → human review CMO (HITL publikasi)
4. Publish ke blog Canon Hub (`/canon/*` sudah publik) + Medium/Mirror (syndikasi)
5. Social post: LinkedIn (founder voice), X, IG (carousel) — jadwal via Claw (HITL batch)
6. Track: organic traffic (Cloudflare Analytics), lead capture (email → D1 `leads`)
7. Hermes simpan: topik konten yang convert → pelajaran untuk kalender berikutnya

**DoD:**
- [ ] 3 artikel SEO publish/minggu (12/minggu × 4 = 48 selama fase)
- [ ] ≥1 lead capture/hari rata-rata
- [ ] Organic traffic naik 20% WoW
- [ ] 0 klaim tanpa bukti (CMO guardrail: cite sumber)

**Failure mode:** Konten tidak convert → A/B test headline; Hermes analisis topik sukses. Burnout Squad Marketing → batch-generate via AI, human review ringan.

**Audit:** `event=content_pub, actor=cmo, detail={article_id, channel, leads}`

---

### RB-3.2 · Outbound Sales (Claw, HITL Batch)

| Atribut | Nilai |
|---|---|
| **Pemilik** | CMO + Claw Actuation (HITL wajib) |
| **Trigger** | Lead list terkumpul (dari RB-3.1) |
| **Prekondisi** | Opt-in consent; template pesan terpersonalisasi (bukan spam) |

**Langkah:**
1. Squad Sales-CS siapkan lead list (dari D1 `leads` + LinkedIn riset)
2. AI personalisasi 50 outreach (bukan blast generik) — referensi spesifik per prospek
3. Claw Actuation tampilkan dry-run batch ke Founder:
   ```
   ⚡ CLAW — MINTA APPROVE BATCH OUTBOUND
   Jumlah    : 50 pesan
   Channel   : LinkedIn DM / email
   Sampel    : [3 pesan contoh]
   Opt-in    : ✅ semua consent
   Reversibel: TIDAK (pesan terkirim)
   🔒 Founder, APPROVE/TOLAK?
   ```
4. Founder review sampel + approve/reject (HITL)
5. Claw eksekusi batch (rate limit: 10/jam, anti-spam)
6. Log balasan → Squad Sales-CS follow-up
7. Opt-out handling: hapus dari list, catat di D1

**DoD:**
- [ ] 50 outreach terkirim (setelah HITL approve)
- [ ] Response rate ≥10% (industri standar)
- [ ] 0 spam complaint (personalisasi + opt-out)
- [ ] 0 aksi tanpa HITL (target mutlak)

**Failure mode:** Spam complaint → pause batch; review personalisasi; cek opt-in. Founder auto-approve tanpa baca → STOP; HITL gate ada karena alasan ([09-PLAYBOOK.md](./09-PLAYBOOK.md) anti-pattern).

**Audit:** `event=outbound, actor=claw+founder, detail={n:50, approved, response_rate}`

---

### RB-3.3 · Onboarding Klien Baru

| Atribut | Nilai |
|---|---|
| **Pemilik** | Squad Sales-CS |
| **Trigger** | Klien baru bayar (webhook Lemon Squeezy sukses) |
| **Prekondisi** | Pembayaran terverifikasi; kuota terisi |

**Langkah:**
1. Auto-trigger: webhook Lemon Squeezy → D1 update kuota → Resend email "selamat datang"
2. Email berisi: magic link login + panduan first task (1 use-case) + FAQ
3. Squad Sales-CS monitor: klien login <24h? Jika tidak → follow-up email (HITL)
4. First-task assist: klien submit task pertama → agen prioritaskan → output + notif
5. CSAT survey setelah first task (1-5 bintang + feedback)
6. Jika CSAT <4 → Squad Sales-CS eskalasi ke Founder (HITL)
7. Hermes simpan: pola onboarding yang sukses → template

**DoD:**
- [ ] Onboarding <10 menit (login → first task submit)
- [ ] First-task output <24h (SLA COO)
- [ ] CSAT ≥4.5 rata-rata
- [ ] 0 klien churn di 30 hari pertama (target ≥60% retention)

**Failure mode:** Klien bingung first task → perbaiki panduan; AI bantu bikin video walkthrough. Churn awal → wawancara exit (Founder HITL); Hermes pelajaran.

**Audit:** `event=onboarding, actor=squad-sales-cs, detail={klien_id, time_to_first_task, csat}`

---

## Fase 4 — SCALE (Otomatisasi & Ekspansi)

> Durasi: Hari 61+ · Role aktif: Semua (agen matang) + Founder (strategi) + Hermes (compound) · Tujuan: skala tanpa headcount.

### RB-4.1 · Chatbot CS AI 24/7

| Atribut | Nilai |
|---|---|
| **Pemilik** | Squad Sales-CS + CTO (integrasi) |
| **Trigger** | Volume CS tiket melebihi kapasitas manusia (>20/hari) |
| **Prekondisi** | KB article cukup; agen routing FAQ terlatih |

**Langkah:**
1. Squad Sales-CS kumpulkan FAQ top-50 dari tiket historis
2. AI (OpenRouter) train klasifikasi: FAQ vs eskalasi manusia
3. CTO build endpoint `/api/cs/chat` (polling/SSE, bukan WebSocket — batas Pages)
4. RAG: Vectorize query KB article → Cohere Rerank → jawaban
5. HITL gate: jika confidence <70% ATAU klien marah → eskalasi ke manusia
6. Dreaming: Hermes ekstrak pola tiket → update KB otomatis
7. Monitor: CSAT chatbot vs manusia; first-response <1h

**DoD:**
- [ ] Chatbot auto-reply 70% FAQ (sisanya eskalasi)
- [ ] First-response <1h (target COO)
- [ ] CSAT chatbot ≥4.0 (sedikit di bawah manusia OK)
- [ ] 0 jawaban halusinasi (Rerank + HITL gate)

**Failure mode:** Chatbot halusinasi → tuning RAG; tambah KB; HITL gate lebih agresif. Klien benci chatbot → opsi "talk to human" always available.

**Audit:** `event=cs_chat, actor=squad-sales-cs, detail={auto_reply_rate, csat, escalations}`

---

### RB-4.2 · Multi-Klien Tenancy (Isolasi Vectorize)

| Atribut | Nilai |
|---|---|
| **Pemilik** | CTO + Specialist-Data |
| **Trigger** | Klien >20 + kebutuhan isolasi pengetahuan per-klien |
| **Prekondisi** | Fase 4; data klien sensitif teridentifikasi |

**Langkah:**
1. CTO + Specialist-Data desain namespace: `klien_<id>_*` prefix di Vectorize
2. Update orchestrator: RAG query scope per `klien_id` (bukan global)
3. Migrasi data existing: tag dokumen dengan `klien_id`
4. Cohere Rerank scope: hanya dokumen klien task-nya (anti cross-klien leak)
5. Audit: test cross-klien access → harus 403/empty
6. Update [04-ARCHITECTURE.md](./04-ARCHITECTURE.md) §11 (tenancy)

**DoD:**
- [ ] Setiap klien punya namespace Vectorize terisolasi
- [ ] RAG query tidak return dokumen klien lain (test adversarial)
- [ ] 0 cross-klien data leak (target mutlak — [13-ZERO-TRUST.md](./13-ZERO-TRUST.md))
- [ ] Perf tidak degradasi >10% (latency RAG)

**Failure mode:** Cross-klien leak → STOP production; rotasi token; notif Specialist-Legal/PDP (UU PDP violation). Perf degradasi → index per-klien (bukan prefix) bila perlu.

**Audit:** `event=tenancy_isolation, actor=cto, detail={namespaces, leak_test:pass}`

---

### RB-4.3 · Hermes Dreaming (Compound Knowledge)

| Atribut | Nilai |
|---|---|
| **Pemilik** | Hermes Memory (`sovereign-memory-dreaming`) |
| **Trigger** | Mingguan (ritual Hermes) |
| **Prekondisi** | ≥50 task selesai; Langfuse trace tersedia |

**Langkah:**
1. Hermes scan task selesai minggu ini (Langfuse trace + D1 `task`)
2. Ekstrak pola:
   - Success pattern: input→output yang berulang & sukses
   - Failure mode: task reject/rework + kenapa
   - Edge case: input anomali yang agen tangani baik/buruk
3. Embed pelajaran ke Vectorize (index `knowledge-base`)
4. Update `LESSONS.md` (ringkasan pelajaran mingguan)
5. RAG next task: query pelajaran lama → agen tidak ulang kesalahan
6. Laporan dreaming ke Founder (mingguan, 1 halaman)

**DoD:**
- [ ] ≥5 pelajaran ter-ekstrak & ter-embed mingguan
- [ ] Pelajaran retrieval relevan ≥85% (test: query pelajaran lama)
- [ ] LESSONS.md terupdate
- [ ] 0 PII di pelajaran (redact sebelum embed — [13-ZERO-TRUST.md](./13-ZERO-TRUST.md) §4.7)

**Failure mode:** Pelajaran tidak relevan di retrieval → tuning embedding; cek query generation. PII bocor → redact regex; audit; rotasi.

**Audit:** `event=dreaming, actor=hermes, detail={lessons_n, retrieval_acc, pii_redacted:true}`

---

## Runbook Lintas-Fase (Operasional Umum)

### RB-X.1 · Incident Response (Secret Bocor)

| Atribut | Nilai |
|---|---|
| **Pemilik** | Specialist-Security + CTO + Founder (HITL) |
| **Trigger** | Secret terdeteksi di repo/log (git-secrets/trufflehog) |

**Langkah:**
1. **STOP** — jangan commit apapun
2. `git reset --hard <commit-sebelum-bocor>` + `git push -f` (hapus dari history)
3. Rotate secret: `npx wrangler secret put <SECRET>` (generate nilai baru)
4. Audit akses: query `audit_log` untuk event terkait secret
5. Notif Founder + Specialist-Legal (jika PDP/GDPR implikasi)
6. Post-mortem: kenapa bocor? Perbaiki `.gitignore` + pre-commit hook
7. Hermes simpan pelajaran → Vectorize (anti-ulang)

**DoD:** secret rotated; history bersih; audit done; post-mortem tertulis; pelajaran ter-simpan.

**Audit:** `event=incident_secret, actor=security+cto, detail={secret_rotated, post_mortem}`

---

### RB-X.2 · Backup & Restore Canon

| Atribut | Nilai |
|---|---|
| **Pemilik** | CTO |
| **Trigger** | Mingguan ATAU sebelum perubahan besar |
| **Prekondisi** | Repo git ter-init; remote GitHub ter-set |

**Langkah:**
1. `cd /home/user/webapp && git add . && git commit -m "backup: pre-<event>"`
2. `git push origin main` (via `sovereign-github-push`)
3. (Opsional) `ProjectBackup` tool → tar.gz ke blob storage
4. Verifikasi: `git log --oneline` + cek remote
5. Restore test: clone ke sandbox kosong → build → smoke test

**DoD:** commit + push sukses; remote sinkron; restore test lulus.

**Audit:** `event=backup, actor=cto, detail={commit, remote_synced}`

---

### RB-X.3 · Sprint Retrospective

| Atribut | Nilai |
|---|---|
| **Pemilik** | COO + Hermes |
| **Trigger** | Akhir tiap sprint (2 minggu) |
| **Prekondisi** | Sprint selesai; data task tersedia |

**Langkah:**
1. COO kumpulkan: task done/in-progress/blocked sprint ini
2. Hermes sintesis: pelajaran utama (success + failure)
3. Co-Founder fasilitasi: apa yang jalan? apa tidak? apa ubah sprint depan?
4. Update [08-SPRINT.md](./08-SPRINT.md): arsip sprint lama, sprint baru di atas
5. Update [07-TODO.md](./07-TODO.md): re-prioritas backlog
6. Update [01-PING.md](./01-PING.md): heartbeat baru
7. Commit: `retro: sprint <n> — <tema>`

**DoD:** retro tertulis; sprint baru terdefinisi; backlog re-prioritas; PING update.

**Audit:** `event=retro, actor=coo+hermes, detail={sprint_n, lessons, changes}`

---

## Pemilik Runbook & Eskalasi

| Runbook | Pemilik primer | Eskalasi jika gagal |
|---|---|---|
| RB-1.1 Riset kompetitor | CMO | Co-Founder → Founder |
| RB-1.2 Wawancara | Founder (HITL) | — (founder = last line) |
| RB-1.3 Bekukan PRD | CPO + Co-Founder | Founder |
| RB-2.1 Bangun tim agen | Co-Founder + CTO | Founder |
| RB-2.2 Setup infra | CTO | Founder (HITL secret) |
| RB-2.3 Build use-case | CPO + Squad Eng | CTO → Founder |
| RB-2.4 Deploy | CTO (HITL) | Founder |
| RB-3.1 Konten organik | CMO | Founder |
| RB-3.2 Outbound | Claw + Founder (HITL) | — (HITL mutlak) |
| RB-3.3 Onboarding | Squad Sales-CS | COO → Founder |
| RB-4.1 Chatbot CS | Squad Sales-CS + CTO | COO → Founder |
| RB-4.2 Tenancy | CTO + Specialist-Data | Specialist-Security → Founder |
| RB-4.3 Dreaming | Hermes | Founder |
| RB-X.1 Incident secret | Specialist-Security + CTO | Founder (HITL) + Legal |
| RB-X.2 Backup | CTO | Founder |
| RB-X.3 Retro | COO + Hermes | Founder |

---

*Runbook ini dibekukan 2026-06-19 (Batch 2). Setiap runbook dieksekusi = entry AUDIT-LOG + Hermes pelajaran. Runbook baru = tambah di sini + update index [00-SSOT.md](./00-SSOT.md).*
