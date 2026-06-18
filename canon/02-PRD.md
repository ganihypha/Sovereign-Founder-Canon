# 02 — PRD · Product Requirements Document

> **Apa yang dibangun & untuk siapa.** Dokumen ini membeku setelah validasi Fase 1. Sebelum itu, ini adalah hipotesis terstruktur yang menunggu bukti dari wawancara pengguna.

---

## 1. Ringkasan Produk

**Nama produk (kerja):** SparkMind AaaS — Agent-as-a-Service Platform

**Satu kalimat:** Platform yang menyewakan **tim agen AI penuh** (16 role) sebagai layanan terkelola di atas infrastruktur Cloudflare hybrid berbiaya nol, agar UMKM/startup dapat meng-outsource pekerjaan berulang (riset, konten, operasional, keuangan) ke agen otonom tanpa mempekerjakan orang.

**Kategori:** B2B SaaS / AI Agent Platform / Managed Agent Service

---

## 2. Masalah yang Diselesaikan

| # | Masalah (hipotesis) | Siapa yang derita | Saat ini mereka... |
|---|---|---|---|
| P1 | UMKM/startup tidak mampu mempekerjakan tim penuh (CTO, marketing, finance, ops) | Solo founder & bisnis <10 orang | Jadi "jack of all trades", burnout, kualitas turun |
| P2 | Pekerjaan berulang (riset kompetitor, konten, invoice, laporan) menyedot waktu strategis | Founder, operator | Manual, lambat, inkonsisten |
| P3 | AI tools ada tapi terpisah-pisah; butuh orkestrasi + konteks korporat | Bisnis yang sudah pakai AI parsial | Copy-paste antar tool, hilang konteks, halusinasi |
| P4 | Biaya infra AI enterprise (Vercel+OpenAI+Pinecone+...) mahal untuk tahap awal | Startup bootstrap | Menunda launch atau over-spend |

> **Catatan validasi:** P1-P4 adalah hipotesis. Wajib diuji via wawancara 10 calon klien (Fase 1) sebelum membekukan PRD. Lihat [11-FOUNDERS-COMPASS.md](./11-FOUNDERS-COMPASS.md).

---

## 3. Target Pengguna (ICP — Ideal Customer Profile)

**Primary ICP (validasi dulu):**
- Solo founder / tim <5 orang yang menjual layanan digital (konsultan, agensi kecil, freelancer teknis)
- Sudah familiar dengan AI dasar (pakai ChatGPT/Claude) tapi belum terorkestrasi
- Pain: waktu kurang, biaya tim mahal, kualitas inkonsisten
- Mampu bayar Rp 200k–1jt/bln untuk layanan agen terkelola

**Secondary ICP (skala):**
- UMKM yang butuh otomasi operasional (invoice, laporan, CS)
- Startup tahap awal yang butuh "virtual C-team"

**Bukan ICP:**
- Enterprise (>100 orang) — butuh on-prem & SLA (di-serve oleh Anthropic/Cloudflare langsung)
- Konsumen individu — produk ini B2B, bukan B2C

---

## 4. Proposal Nilai (Value Proposition)

> **"Tim AI penuh dengan harga satu langganan. Anda fokus keputusan, agen eksekusi."**

3 Pilar:
1. **Tim, bukan tool** — klien dapat 16 role agen (CTO/CMO/CFO/...) yang berkoordinasi, bukan 1 chatbot kosong
2. **Biaya nol di sisi infra** — margin tinggi karena stack $0/bln; klien bayar untuk nilai orkestrasi
3. **Aman & teraudit** — Zero Trust + Langfuse trace + HITL gate pada aksi kritis (payment/legal/outbound)

---

## 5. Fitur Inti (MVP)

> Daftar lengkap & prioritas: [12-FEATURES.md](./12-FEATURES.md)

**Wajib MVP (Fase 3):**
- F1 — Dashboard klien: saldo kuota, riwayat task, status agen
- F2 — Submit task (natural language) → orchestrator routing ke role agen
- F3 — 1 use-case penuh end-to-end (pilih 1: "Riset kompetitor + laporan" ATAU "Konten SEO batch")
- F4 — Sistem kuota kredit (D1) + webhook Lemon Squeezy untuk isi ulang
- F5 — Output task via dashboard + email (Resend/via Lemon Squeezy)

**Nice-to-have (Fase 4):**
- F6 — Multi-klien tenancy & isolasi konteks (Vectorize per-klien)
- F7 — Integrasi WhatsApp outbound (Claw, HITL gate)
- F8 — Dreaming & laporan pelajaran otomatis (Hermes)
- F9 — Marketplace template prompt per industri

---

## 6. Model Bisnis & Harga

| Paket | Harga | Kuota | Cocok untuk |
|---|---|---|---|
| **Free trial** | Rp 0 (7 hari) | 5 task | Uji coba |
| **Starter** | Rp 200k/bln | 50 task/bln | Solo founder |
| **Growth** | Rp 750k/bln | 300 task/bln | Tim <5 |
| **Scale** | Rp 2jt/bln | Unlimited (fair-use) | UMKM aktif |

- Penagihan via **Lemon Squeezy (Merchant of Record)** — tangani PPN/tax global, founder fokus produk
- Kuota = jumlah task agen; 1 task = 1 workflow orchestrator (bisa multi-role)
- Margin: biaya variabel hanya LLM token (OpenRouter free/cheap) + Rerank (1k gratis) — sisanya margin

> **Exit criteria harga:** validasi 5 calon klien mau bayar harga Starter sebelum build MVP (Founder's Playbook: "reach revenue before scaling headcount").

---

## 7. Non-Goals (Yang BUKAN Dibangun Sekarang)

Untuk mencegah over-engineering (aturan Zenith):

- ❌ Mobile app native — web responsive cukup
- ❌ On-prem / self-host untuk klien — fokus cloud managed
- ❌ Real-time streaming chat (WebSocket) — Cloudflare Pages tanpa server persisten; pakai poll/SSE
- ❌ Video/audio processing — di luar batas Workers (10-30ms CPU)
- ❌ Marketplace pihak ketiga — bangun demand dulu
- ❌ Multi-bahasa UI di MVP — Indonesia dulu, EN di skala
- ❌ SSO/SAML enterprise — Fase 4+

---

## 8. Asumsi & Dependensi

**Asumsi:**
- Free-tier Cloudflare/Upstash/Cohere/Jina/OpenRouter/Langfuse tetap tersedia & kuota cukup untuk MVP
- Calon klien ICP bisa dijangkau via komunitas (LinkedIn, Product Hunt, grup founder ID)
- OpenRouter DeepSeek R1 cukup andal untuk task agentic dasar

**Dependensi eksternal:**
- Lemon Squeezy webhook可用 (validasi signature)
- Cloudflare Workers + bindings (D1/Vectorize/KV)可用 di region pengguna
- Jina Reader bisa fetch situs target klien

---

## 9. Kriteria Sukses (MVP Launch)

| Kriteria | Target | Cara ukur |
|---|---|---|
| Validasi masalah | 10 wawancara, ≥7 konfirmasi P1-P4 | Log wawancara |
| Willingness to pay | ≥5 commit ke Starter sebelum build | Pre-order/waitlist |
| MVP berfungsi | 1 use-case end-to-end sukses 90% | Langfuse trace sukses rate |
| First revenue | 1 transaksi sukses via Lemon Squeezy | Webhook + D1 record |
| Stabilitas | <5% error rate task | Langfuse + dashboard |

---

## 10. Open Questions (Belum Terjawab)

- [ ] Use-case mana yang jadi MVP: riset kompetitor atau konten SEO? (putuskan setelah wawancara)
- [ ] Apakah klien mau "task-based" atau "chat-based" interaction model?
- [ ] Channel akuisisi utama: LinkedIn organik, Product Hunt, atau outbound WA?
- [ ] Brand final: "SparkMind" atau nama lain? (placeholder dulu)

> Item ini wajib di-jawab sebelum membekukan PRD. Tandai ✅ saat selesai & pindah ke bagian relevan.

---

*PRD ini hidup. Setiap keputusan validasi → update dokumen + commit. Setelah Fase 1 selesai, bagian "Open Questions" harus kosong & PRD dibekukan.*
