# Sovereign Founder — Canon Hub

> **Canon Docs SSOT-first** untuk arsitektur **Solo Founder + Full AI Team = Agent-as-a-Service (AaaS)** di atas **Stack Hybrid Cloudflare** berbiaya `Rp 0.00 / bulan`.

## Project Overview
- **Name:** Sovereign Founder Canon Hub
- **Goal:** Sumber kebenaran tunggal (Single Source of Truth) untuk membangun startup AaaS sebagai solo founder dengan tim agen AI penuh (16 role) di atas stack hybrid Cloudflare
- **Doctrine:** Founder + Mandor AI — Anda konduktor orkestra, AI eksekutor teknis
- **Stack:** Cloudflare Pages + Workers + LangGraph.js + Upstash Redis + Vectorize + D1 + Cohere Rerank + Jina Reader + OpenRouter + Langfuse + Lemon Squeezy (semua free-tier, $0/bln)

## URLs
- **Canon Hub (sandbox):** https://3000-iugzy9mupn42eo0d6za40-ad490db5.sandbox.novita.ai
- **Production:** (belum deploy — butuh pilih path: BYOK vs Genspark-hosted)
- **GitHub referensi:** https://github.com/Elfares24/Anthropic-Canon · https://github.com/Elfares24/Cloudflare

## Canon Docs (15 dokumen)

| # | Dokumen | Lapisan |
|---|---|---|
| 00 | [SSOT](./canon/00-SSOT.md) | Meta — sumber kebenaran + index |
| 01 | [PING](./canon/01-PING.md) | Status heartbeat |
| 02 | [PRD](./canon/02-PRD.md) | Product requirements |
| 03 | [DESIGN](./canon/03-DESIGN.md) | UX/UI & alur |
| 04 | [ARCHITECTURE](./canon/04-ARCHITECTURE.md) | Alur data & agen |
| 05 | [STACK](./canon/05-STACK.md) | Matriks 10 komponen hybrid |
| 06 | [TEAM-AGENTS](./canon/06-TEAM-AGENTS.md) | 16 role AI (5 lapis) |
| 07 | [TODO](./canon/07-TODO.md) | Backlog eksekusi |
| 08 | [SPRINT](./canon/08-SPRINT.md) | Perencanaan 2-mingguan |
| 09 | [PLAYBOOK](./canon/09-PLAYBOOK.md) | Workflow Founder+Mandor AI |
| 10 | [REFERENCES](./canon/10-REFERENCES.md) | Sumber kanonik (86+10+6) |
| 11 | [FOUNDER'S COMPASS](./canon/11-FOUNDERS-COMPASS.md) | 4 fase startup AaaS |
| 12 | [FEATURES](./canon/12-FEATURES.md) | Daftar fitur MoSCoW |
| 13 | [ZERO-TRUST](./canon/13-ZERO-TRUST.md) | Keamanan agen otonom |
| 14 | [GLOSSARY](./canon/14-GLOSSARY.md) | Glosarium A-Z |

## Data Architecture
- **Data Models:** D1 SQL — `klien`, `transaksi`, `task`, `audit_log` (lihat [04-ARCHITECTURE](./canon/04-ARCHITECTURE.md))
- **Storage Services:** Cloudflare D1 (transaksi), KV (secret), Vectorize (RAG vektor), Upstash Redis (session), R2/Artifacts (output)
- **Data Flow:** request → gateway (auth+kuota) → orchestrator (LangGraph routing) → role agen (RAG+reasoning) → evaluator (Rerank+HITL) → persist (D1+audit+notif) → output

## User Guide
1. Buka Canon Hub di browser → lihat grid 15 dokumen
2. Klik kartu untuk baca dokumen (markdown di-render dengan navigasi prev/next)
3. Mulai onboarding: 00-SSOT → 02-PRD → 04-ARCH → 05-STACK → 06-TEAM → 09-PLAYBOOK
4. Operasional harian: 01-PING → 08-SPRINT → 07-TODO

## Deployment
- **Platform:** Cloudflare Pages
- **Status:** ⏳ Menunggu pilihan path deploy (BYOK vs Genspark-hosted)
- **Tech Stack:** Hono 4 + TypeScript + Vite 6 + Wrangler 4 + Tailwind CDN + marked.js + FontAwesome
- **Build:** `npm run build` → `dist/` (worker 53KB)
- **Dev:** `pm2 start ecosystem.config.cjs` (port 3000)
- **Last Updated:** 2026-06-18

## Sumber Sintesis
Canon ini disintesis dari:
- 2 repo referensi: Anthropic-Canon (86 artikel/9 kategori) + Cloudflare-canonic (10-layer docs)
- 4 txt upload: panduan Solo+AI, matriks stack hybrid, God-Tier expansion, daftar skill
- 6 PDF enterprise: Founder's Playbook 2026, State of AI Agents, Building Effective AI Agents, Zero Trust, Deploying Claude Cowork, Building AI Agents for Enterprise
- 18 skill sovereign: master-boot, team-boot, C-Suite, squads, specialists, claw, hermes
