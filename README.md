# Sovereign Founder — Canon Hub

> **Canon Docs SSOT-first** untuk arsitektur **Solo Founder + Full AI Team = Agent-as-a-Service (AaaS)** di atas **Stack Hybrid Cloudflare** berbiaya `Rp 0.00 / bulan`.

## Project Overview
- **Name:** Sovereign Founder Canon Hub
- **Goal:** Sumber kebenaran tunggal (Single Source of Truth) untuk membangun startup AaaS sebagai solo founder dengan tim agen AI penuh (16 role) di atas stack hybrid Cloudflare
- **Doctrine:** Founder + Mandor AI — Anda konduktor orkestra, AI eksekutor teknis
- **Stack:** Cloudflare Pages + Workers + LangGraph.js + Upstash Redis + Vectorize + D1 + Cohere Rerank + Jina Reader + OpenRouter + Langfuse + Lemon Squeezy (semua free-tier, $0/bln)
- **Skill Doctrine:** `Sovereign-Founder.Skill.md` (v8.0.0 OVERRIDE-LOCK) — master system prompt untuk agen utama (GLM 5.2 / Claude)

## URLs
- **Production (Cloudflare Pages, BYOK):** https://sovereign-founder-canon.pages.dev
- **Latest deployment:** https://b595d1a2.sovereign-founder-canon.pages.dev
- **Skill.md (doctrine):** https://sovereign-founder-canon.pages.dev/Sovereign-Founder.Skill.md
- **Health:** https://sovereign-founder-canon.pages.dev/api/health
- **GitHub (this repo):** https://github.com/ganihypha/Sovereign-Founder-Canon
- **GitHub referensi:** https://github.com/Elfares24/Anthropic-Canon · https://github.com/Elfares24/Cloudflare

## Canon Docs (18 dokumen — Batch 1 + Batch 2)

### Batch 1 — Fondasi (15 dokumen, frozen 2026-06-18)

| # | Dokumen | Lapisan |
|---|---|---|
| 00 | [SSOT](./canon/00-SSOT.md) | Meta — sumber kebenaran + index |
| 01 | [PING](./canon/01-PING.md) | Status heartbeat |
| 02 | [PRD](./canon/02-PRD.md) | Product requirements |
| 03 | [DESIGN](./canon/03-DESIGN.md) | UX/UI & alur |
| 04 | [ARCHITECTURE](./canon/04-ARCHITECTURE.md) | Alur data & agen |
| 05 | [STACK](./canon/05-STACK.md) | Matriks 12 komponen hybrid |
| 06 | [TEAM-AGENTS](./canon/06-TEAM-AGENTS.md) | 16 role AI (5 lapis) |
| 07 | [TODO](./canon/07-TODO.md) | Backlog eksekusi |
| 08 | [SPRINT](./canon/08-SPRINT.md) | Perencanaan 2-mingguan |
| 09 | [PLAYBOOK](./canon/09-PLAYBOOK.md) | Workflow Founder+Mandor AI |
| 10 | [REFERENCES](./canon/10-REFERENCES.md) | Sumber kanonik (86+10+6) |
| 11 | [FOUNDER'S COMPASS](./canon/11-FOUNDERS-COMPASS.md) | 4 fase startup AaaS |
| 12 | [FEATURES](./canon/12-FEATURES.md) | Daftar fitur MoSCoW |
| 13 | [ZERO-TRUST](./canon/13-ZERO-TRUST.md) | Keamanan agen otonom |
| 14 | [GLOSSARY](./canon/14-GLOSSARY.md) | Glosarium A-Z |

### Batch 2 — Operasional (3 dokumen, frozen 2026-06-19)

| # | Dokumen | Lapisan |
|---|---|---|
| 15 | [RUNBOOKS](./canon/15-RUNBOOKS.md) | Runbook step-by-step per fase (Idea→MVP→Launch→Scale) + DoD |
| 16 | [API-SPEC](./canon/16-API-SPEC.md) | Kontrak REST: auth, task, webhook, error code, rate limit |
| 17 | [PROMPT-TEMPLATES](./canon/17-PROMPT-TEMPLATES.md) | System prompt siap-pakai per role (16 role) |

### Skill Doctrine (1 file, v8.0.0)

| File | Lapisan |
|---|---|
| [Sovereign-Founder.Skill.md](./Sovereign-Founder.Skill.md) | Master system prompt — doctrine 7 Non-Negotiables + 16 role + 8 fase cycle |

## Data Architecture
- **Data Models:** D1 SQL — `klien`, `transaksi`, `task`, `audit_log` (lihat [04-ARCHITECTURE](./canon/04-ARCHITECTURE.md))
- **Storage Services:** Cloudflare D1 (transaksi), KV (secret), Vectorize (RAG vektor), Upstash Redis (session), R2/Artifacts (output)
- **Data Flow:** request → gateway (auth+kuota) → orchestrator (LangGraph routing) → role agen (RAG+reasoning) → evaluator (Rerank+HITL) → persist (D1+audit+notif) → output

## User Guide
1. Buka Canon Hub di browser → lihat grid 18 dokumen
2. Klik kartu untuk baca dokumen (markdown di-render dengan navigasi prev/next)
3. Mulai onboarding: 00-SSOT → 02-PRD → 04-ARCH → 05-STACK → 06-TEAM → 09-PLAYBOOK
4. Operasional harian: 01-PING → 08-SPRINT → 07-TODO
5. Eksekusi operasional: 15-RUNBOOKS → 16-API-SPEC → 17-PROMPT-TEMPLATES
6. Skill doctrine: baca Sovereign-Founder.Skill.md sebagai system prompt agen utama

## Deployment
- **Platform:** Cloudflare Pages (BYOK — akun CF user sendiri)
- **Project name:** `sovereign-founder-canon`
- **Status:** ✅ Active (deployed 2026-06-19)
- **Production URL:** https://sovereign-founder-canon.pages.dev
- **Deploy skill:** `sovereign-cf-byok-deploy` (BYOK path, user-picked)
- **Tech Stack:** Hono 4 + TypeScript + Vite 6 + Wrangler 4 + Tailwind CDN + marked.js + FontAwesome
- **Build:** `npm run build` → `dist/` (worker 53.86 kB, 20 files)
- **Dev:** `pm2 start ecosystem.config.cjs` (port 3000)
- **Last Updated:** 2026-06-19

## Sumber Sintesis
Canon ini disintesis dari:
- 2 repo referensi: Anthropic-Canon (86 artikel/9 kategori) + Cloudflare-canonic (10-layer docs)
- 4 txt upload: panduan Solo+AI, matriks stack hybrid, God-Tier expansion, daftar skill
- 6 PDF enterprise: Founder's Playbook 2026, State of AI Agents, Building Effective AI Agents, Zero Trust, Deploying Claude Cowork, Building AI Agents for Enterprise
- 18 skill sovereign: master-boot, team-boot, C-Suite (CTO/CMO/CPO/CFO/COO), squads (5), specialists, claw, hermes, fullstack-cycle, cf-byok-deploy, github-push, verify-rubric, zero-trust, credit-aware, memory-dreaming, orchestration-patterns

## Features Not Yet Implemented
- Fase 1: Validasi masalah (wawancara 10 calon klien) — belum mulai
- Fase 2: Bangun 16 role agen di LangGraph (routing akurasi ≥90%) — template prompt siap di 17-PROMPT-TEMPLATES
- Fase 3: 1 use-case MVP end-to-end + pembayaran Lemon Squeezy
- Fase 4: Multi-tenancy Vectorize, chatbot CS 24/7, Hermes dreaming compound
- Custom domain `sparkmind.web.id` (opsional, butuh DNS pointing ke Cloudflare)

## Recommended Next Steps
1. **Fase 1 — Validasi:** Wawancara 10 calon klien ICP (RB-1.2 di 15-RUNBOOKS)
2. **Fase 2 — Tim agen:** Setup LangGraph + integrasi template prompt (17-PROMPT-TEMPLATES)
3. **Fase 2 — Infra:** D1/KV/Vectorize create + 8 secret via `wrangler secret put`
4. **Fase 2 — Build MVP:** 1 use-case end-to-end + webhook Lemon Squeezy
5. **Push GitHub:** skill `sovereign-github-push` untuk version control + backup
