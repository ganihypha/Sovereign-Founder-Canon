# 09 — PLAYBOOK · Workflow Founder + Mandor AI

> **Bagaimana founder bekerja harian.** Dokumen ini membekukan ritual & workflow: dari boot sesi sampai deploy. Inti filosofi: **Founder + Mandor AI** — Anda konduktor orkestra, AI eksekutor teknis.

---

## 1. Pola Pikir Utama: Founder + Mandor AI

**Pergeseran peran (kanonik — Founder's Playbook Anthropic 2026):**
> Founder yang belum pernah menulis kode kini ship aplikasi produksi, mencapai revenue sebelum scaling headcount. Peran founder bergeser dari **individual contributor → orchestrator**, fokus pada "kerja yang hanya founder bisa".

| Lama (IC) | Baru (Orchestrator) |
|---|---|
| Nulis kode sendiri | Delegasi coding ke Squad Engineering |
| Riset pasar manual | Delegasi riset ke CMO + AI |
| Buat konten sendiri | Delegasi konten ke Squad Marketing |
| Layanan pelanggan manual | Delegasi CS ke Squad Sales-CS |
| **Anda pegang:** visi, validasi masalah, keputusan strategis, hubungan klien tier-1, HITL | |

**Tiga pilar mindset:**
1. **Pergeseran Peran** — Anda bukan pekerja teknis tunggal, Anda konduktor orkestra
2. **Fokus Inti** — Ambil alih visi produk, validasi masalah pengguna, keputusan strategis
3. **Delegasi AI** — Serahkan kode, riset pasar, konten, layanan pelanggan ke tim agen

---

## 2. Ritual Harian Founder

### Pagi (15 menit)
```
1. Boot sesi — "@sovereign-master-boot" (1 kalimat)
2. Baca [01-PING.md] — cek heartbeat, blocker, prioritas hari ini
3. Baca [08-SPRINT.md] — ambil 1-3 task fokus hari ini
4. Review HITL queue — approve/reject aksi kritis yang menunggu
```

### Siang (eksekusi, agen kerja)
```
5. Jika task Anda = keputusan strategis → rapat C-Suite (sovereign-team-boot)
6. Jika task = validasi/wawancara → Anda lakukan (HITL, manusia)
7. Monitor Langfuse — cek agen yang stuck/halusinasi
8. Co-Founder Agent bantu sintesis posisi C-Suite
```

### Sore (10 menit)
```
9.  Update [01-PING.md] — geser Done/In Progress/Next Up
10. Hermes dreaming — simpan pelajaran hari ini
11. Commit git — "ping: update <tanggal>" + task yang selesai
```

---

## 3. Workflow Teknis (Full Cycle)

Di-ambil dari skill `sovereign-fullstack-cycle` (SOVEREIGN-SKILLS v5.0 = BAGAIMANA eksekusi):

```
Fase 0 — Context Injection (sovereign-context-injection)
  └─ Baca canon + LESSONS + scope lock untuk sesi ini
       │
       ▼
Fase 1 — Plan (Orchestrator + CPO)
  └─ Pecah task → role → subtasks → dependency graph
       │
       ▼
Fase 2 — Build (Squad Engineering, dikepalai CTO)
  └─ Code → test lokal → sovereign-verify-rubric DoD
       │
       ▼
Fase 3 — Verify (sovereign-verify-rubric)
  └─ Cek Definition of Done sebelum commit
  └─ Cohere Rerank untuk output agen; unit test untuk kode
       │
       ▼
Fase 4 — Secure (sovereign-zero-trust)
  └─ Scan secret bocor; cek .gitignore; signature validation
       │
       ▼
Fase 5 — Deploy (sovereign-cf-byok-deploy)
  └─ Build → wrangler deploy → verify production URL
       │
       ▼
Fase 6 — Push (sovereign-github-push)
  └─ Commit + push GitHub (version control + backup)
       │
       ▼
Fase 7 — Dream (sovereign-memory-dreaming)
  └─ Extract pelajaran → Vectorize → LESSONS.md
```

> Setiap fase punya DoD. Tidak boleh lompat fase tanpa verify. Lihat `sovereign-verify-rubric`.

---

## 4. 4 Fase Startup (Di-remap untuk AaaS 2026)

> Sumber kanonik: **The Founder's Playbook: Building an AI-Native Startup** (Anthropic, 2026-05-14). Detail exit criteria & failure mode: [11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md).

### Fase 1 — Validasi Masalah & Ideasi (Hari 1-7)

| Langkah | Aksi | Role | Tool |
|---|---|---|---|
| 1.1 | Cari masalah nyata di industri yang Anda pahami | Founder (HITL) | Wawancara |
| 1.2 | Riset kompetitor via AI (analisis ulasan buruk, tren) | CMO + AI | Jina Reader + OpenRouter |
| 1.3 | Wawancara 10 calon klien — validasi willingness to pay | Founder (HITL) | Script wawancara |
| 1.4 | Sintesis temuan → update [02-PRD.md] | CPO + Co-Founder | — |

**Exit criteria:** ≥7/10 konfirmasi masalah; ≥5 commit ke Starter sebelum build.

### Fase 2 — Membangun Tim Agen AI (Hari 8-14)

| Langkah | Aksi | Role |
|---|---|---|
| 2.1 | Buat instruksi spesifik (prompt template) per role | Co-Founder + C-Suite |
| 2.2 | Setup 16 role agen di LangGraph + persona playbook | CTO + Squad Eng |
| 2.3 | Tes routing orchestrator (task → role akurasi) | Orchestrator |
| 2.4 | Integrasi RAG (Vectorize + Cohere Rerank) | CTO + Specialists |
| 2.5 | Setup audit Langfuse | CTO |

**Exit criteria:** Routing akurasi ≥90% di 20 task dummy; audit trace lengkap.

### Fase 3 — Pembuatan MVP (Hari 15-30)

| Langkah | Aksi | Role |
|---|---|---|
| 3.1 | Batasi fitur: 1 use-case inti (pilih via wawancara) | CPO (HITL) |
| 3.2 | Desain cepat via AI (v0.dev / Galileo AI) | CPO + Squad Product |
| 3.3 | Build dashboard + auth + pembayaran | Squad Engineering |
| 3.4 | Implementasi 1 use-case end-to-end | Squad Engineering + role terkait |
| 3.5 | Deploy ke Cloudflare Pages (BYOK) | CTO + sovereign-cf-byok-deploy |
| 3.6 | Luncurkan ke komunitas (Product Hunt, LinkedIn, grup founder) | CMO + Claw (HITL) |

**Exit criteria:** MVP live; 1 transaksi sukses; error rate <5%.

### Fase 4 — Otomatisasi Skala Besar

| Langkah | Aksi | Role |
|---|---|---|
| 4.1 | Pasang chatbot CS AI 24/7 | Squad Sales-CS |
| 4.2 | Jadwalkan konten pemasaran otomatis | Squad Marketing |
| 4.3 | Multi-klien tenancy + isolasi Vectorize | CTO |
| 4.4 | Dreaming & auto-ekstrak pelajaran | Hermes |
| 4.5 | Marketplace template prompt per industri | CPO + CMO |
| 4.6 | Skala outbound (Claw, HITL batch approve) | CMO + Claw |

**Exit criteria:** MRR target tercapai; retention ≥60%; teamagen matang.

---

## 5. Keunggulan & Tantangan Model Solo + AI

### Keunggulan
- **Biaya operasional sangat rendah** — stack $0/bln, var-cost only saat jual
- **Pengambilan keputusan super cepat** — 1 founder, tidak perlu konsensus besar
- **Kepemilikan saham 100%** — tidak ada equity dilution untuk tim awal
- **Skala tanpa headcount** — 16 agen serap beban; revenue sebelum hiring
- **Audit penuh** — Langfuse trace setiap keputusan agen

### Tantangan & Mitigasi
| Tantangan | Mitigasi |
|---|---|
| **Burnout mental** (kelola semua sendiri) | 16 agen serap beban teknis; HITL hanya keputusan kritis; ritual harian pendek (25 menit) |
| **AI butuh pengawasan manusia** (factual error) | HITL gate pada output customer-facing; Cohere Rerank potong halusinasi; Hermes simpan pelajaran |
| **Kesepian founder** | Komunitas founder (LinkedIn, grup); Co-Founder Agent sebagai sparring partner |
| **Single point of failure** (jika founder sakit) | Dokumentasi Canon lengkap; agen bisa lanjut operasional; backup prosedur |

---

## 6. Perintah Cepat (Cheat Sheet)

| Mau... | Perintah / Aksi |
|---|---|
| Mulai sesi | `@sovereign-master-boot` → baca PING |
| Rapat tim penuh | `@sovereign-team-boot` → spawn 16 role |
| Deploy production | `@sovereign-cf-byok-deploy` |
| Push GitHub | `@sovereign-github-push` |
| Hemat kredit | `@sovereign-credit-aware` (perketat mode) |
| Verifikasi kualitas | `@sovereign-verify-rubric` |
| Cek keamanan | `@sovereign-zero-trust` |
| Ingat pelajaran | `@sovereign-memory-dreaming` |
| Pecah task besar | `@sovereign-orchestration-patterns` |
| Multi-agent Python | `@sovereign-crewai-swarm` |

---

## 7. Anti-Pattern (Yang TIDAK Boleh Dilakukan)

- ❌ **Micro-manage agen** — Anda bukan pengawas baris kode; lihat output, bukan proses
- ❌ **Skip HITL** — gate kritis ada karena alasan; jangan auto-approve tanpa baca
- ❌ **Tambah komponen stack impulsif** — Aturan Zenith; lewat rapat C-Suite dulu
- ❌ **Build tanpa validasi** — wawancara dulu, kode kemudian
- ❌ **Commit tanpa verify** — sovereign-verify-rubric DoD wajib
- ❌ **Simpan secret di repo** — selalu `wrangler secret put`
- ❌ **Janji yang tidak bisa ditepati** — D-1 Truth-Lock; jujur soal batas
- ❌ **Multi-agent prematur** — mulai single-agent, tambah hanya saat dibuktikan perlu
- ❌ **Abaikan Hermes** — pelajaran yang tidak disimpan = kesalahan yang diulang

---

## 8. Checklist Sebelum Deploy (DoD Production)

- [ ] Kode lulus `sovereign-verify-rubric`
- [ ] `sovereign-zero-trust` scan: tidak ada secret di repo
- [ ] `.gitignore` benar (`.dev.vars`, `*.zip`, token)
- [ ] Migration D1 di-apply (`wrangler d1 migrations apply`)
- [ ] Secret di-set via `wrangler secret put` (bukan di wrangler.toml)
- [ ] Webhook Lemon Squeezy signature validation aktif
- [ ] Langfuse trace aktif & terkirim
- [ ] Cohere Rerank di-pipeline RAG
- [ ] HITL gate UI berfungsi
- [ ] Error handling: fallback model, retry, queue
- [ ] Smoke test production URL (`curl` + manual click)
- [ ] Update [01-PING.md] dengan URL produksi

---

*Playbook ini dibekukan 2026-06-18. Workflow = sumber kebenaran untuk cara founder bekerja. Iterasi ritual lewat retrospective + update dokumen.*
