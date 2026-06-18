# 03 — DESIGN · UX/UI & Alur Pengguna

> **Bagaimana tampilan & alur pengguna.** Mengunci prinsip desain, layout, dan journey klien. Prinsip Anthropic "AI-native" + Founder's Playbook: antarmuka harus menyaingi kecepatan pikiran founder solo — **minimal klik, maksimal hasil**.

---

## 1. Prinsip Desain

| Prinsip | Implementasi |
|---|---|
| **Founder-speed** | Setiap aksi utama ≤3 klik dari dashboard |
| **Transparency** | Klien lihat role agen mana kerjakan task + trace Langfuse (saat debug) |
| **Trust via audit** | HITL gate tampil jelas; klien tahu kapan agen butuh approve-nya |
| **Hemat kognitif** | 1 halaman utama (dashboard); sub-fitur di tab, bukan halaman baru |
| **Mobile-first responsive** | Tailwind; bisa approve HITL dari HP |
| **Bahasa** | Indonesia untuk MVP; EN di skala |

---

## 2. Information Architecture

```
Dashboard (/, utama)
├── Overview     — saldo kuota, task aktif, grafik usage
├── Task Baru    — form submit natural-language
├── Riwayat      — list task + filter status
├── Top-up       — pricing + checkout Lemon Squeezy
├── Pengaturan   — profil, API key (jika ada), notif preference
└── Bantuan      — FAQ + cara pakai + kontak

Landing (publik, /)
├── Hero         — value prop 1 kalimat + CTA "Coba Gratis"
├── Cara Kerja   — 3 langkah: submit → agen kerja → output
├── Tim Agen     — showcase 16 role (CTO/CMO/CFO/...)
├── Harga        — 4 paket
├── FAQ
└── Footer

Canon Hub (publik, /canon)
└── Browser dokumen canon (00-14) — baca SSOT, PRD, dll
```

---

## 3. Journey Klien (Happy Path)

```
1. Mendarat di landing → klik "Coba Gratis 7 hari"
2. Email magic link (Resend) → login, saldo 5 task
3. Dashboard: lihat saldo 5, CTA "Mulai Task Pertama"
4. Form task: 
   "Riset 3 kompetitor utama untuk bisnis kopi specialty saya di Jakarta. 
    Output: tabel perbandingan harga + peluang gap."
5. Submit → status "queued" → "running (role: CMO + squad-marketing)"
6. Jika HITL needed: notif "Agen butuh konfirmasi output sebelum kirim"
   └─ Klien review draft → Approve / Request revision
7. Task done → notif email + dashboard "Output siap"
8. Klien baca output (markdown render) → download
9. Saldo -1 (sisa 4)
10. Saat saldo ≤1 → banner "Top-up untuk lanjut"
11. Klik top-up → Lemon Squeezy checkout → saldo +50
```

---

## 4. Wireframe Dashboard (utama)

```
┌─────────────────────────────────────────────────────────┐
│  [Logo] SparkMind    Dashboard · Riwayat · Top-up · ⚙   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Halo, Reza 👋          Saldo Kuota:  4 task            │
│  Paket: Starter         [Top-up]                        │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Mulai Task Baru                                  │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  Deskripsikan kebutuhan Anda...             │  │  │
│  │  │  (natural language)                          │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │  [Kirim ke Tim Agen →]                            │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  Task Aktif (1)                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ ⏳ Riset kompetitor kopi Jakarta                   │  │
│  │    Role: CMO + squad-marketing · 2 menit berjalan  │  │
│  │    [Lihat progres trace]                          │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  Riwayat (3)                              [Lihat semua] │
│  ✅ Konten SEO batch     · 2 jam lalu   · CMO           │
│  ✅ Analisis invoice     · kemarin      · CFO           │
│  ⚠️ Butuh approve        · 5 menit lalu · HITL          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Komponen UI Standar

| Komponen | Library | Catatan |
|---|---|---|
| Styling | Tailwind CSS (CDN) | Utility-first, responsif |
| Ikon | FontAwesome 6.4 (CDN) | `fas fa-robot`, `fa-shield`, dll |
| Chart | Chart.js (CDN) | Grafik usage kuota |
| HTTP | fetch / axios (CDN) | API call ke Workers |
| Date | dayjs (CDN) | Format waktu relatif ("2 jam lalu") |
| Markdown render | marked.js (CDN) | Render output agen |
| Notifikasi | Toast inline (custom) | Hindari dependency berat |

> Semua via CDN — sesuai prinsip lightweight Cloudflare Pages. Tidak bundle NPM besar di frontend.

---

## 6. State Frontend & API Contract

**Endpoint utama (Hono di Workers):**

| Method | Path | Fungsi |
|---|---|---|
| POST | `/api/auth/magic-link` | Kirim email magic link |
| GET | `/api/auth/verify` | Verifikasi token login |
| GET | `/api/me` | Profil + saldo klien |
| POST | `/api/task` | Submit task baru |
| GET | `/api/task/:id` | Detail + output task |
| GET | `/api/task/:id/trace` | Langfuse trace (debug) |
| POST | `/api/task/:id/approve` | HITL approve |
| POST | `/api/task/:id/reject` | HITL reject + feedback |
| GET | `/api/tasks` | List riwayat (paginate) |
| POST | `/api/webhook/lemon` | Webhook Lemon Squeezy |
| GET | `/api/health` | Status sistem |

**Response format:**
```json
{ "ok": true, "data": {...}, "error": null }
{ "ok": false, "data": null, "error": { "code": "QUOTA_EXHAUSTED", "message": "..." } }
```

---

## 7. Tampilan Output Task

```
┌─────────────────────────────────────────────────────────┐
│  ✅ Riset Kompetitor Kopi Jakarta                        │
│  Role: CMO + squad-marketing · Selesai 14:32            │
│  Token: 4.2k · Trace: [Langfuse]                        │
├─────────────────────────────────────────────────────────┤
│  ## Tabel Perbandingan Harga                            │
│  | Brand    | Espresso | Cappuccino | ... |             │
│  |----------|----------|------------|-----|             │
│  | Anomali  | 25k      | 32k        | ... |             │
│  ...                                                    │
│  ## Peluang Gap                                         │
│  1. Tidak ada pemain di segmen ...                      │
│  [Sumber: jina.ai/...] [Sumber: ...]                    │
├─────────────────────────────────────────────────────────┤
│  [Download .md] [Kirim ke email] [Task serupa?]         │
└─────────────────────────────────────────────────────────┘
```

---

## 8. Empty States & Error States

| State | Tampilan |
|---|---|
| Belum ada task | Ilustrasi + "Mulai task pertama Anda — coba: 'Riset kompetitor...'" |
| Kuota habis | Banner amber + CTA top-up, form task disabled |
| Task gagal | Merah + "Agen gagal: <reason>. Tidak dikenakan kuota. [Retry]" |
| HITL menunggu | Amber + "Agen butuh konfirmasi Anda sebelum output final" |
| Jaringan down | Skeleton + auto-retry 3x + pesan ramah |

---

## 9. Aksesibilitas & Performa

- Kontras WCAG AA; tombol min 44px touch target
- Semantic HTML (`<main>`, `<nav>`, `<section>`)
- Lighthouse target: Performance ≥90, Accessibility ≥90
- LCP <2s (Cloudflare CDN edge)
- Tidak blocking render (CDN async)

---

## 10. Brand & Tone (kerja)

- **Nama (placeholder):** SparkMind
- **Tone:** Profesional tapi hangat; "agen" bukan "bot"; "tim" bukan "tool"
- **Warna (kerja):** Indigo primary (#4f46e5), slate neutral, emerald success, amber warning, rose error
- **Tipografi:** System font stack + Inter (CDN) untuk heading

> Brand final diputuskan setelah Fase 1 validasi. Lihat [02-PRD.md](./02-PRD.md) Open Questions.

---

*Desain ini dibekukan 2026-06-18. Iterasi visual lewat prototype v0.dev/Galileo AI (Fase 3) tetap mengikuti struktur ini.*
