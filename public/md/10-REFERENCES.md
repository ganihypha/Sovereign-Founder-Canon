# 10 — REFERENCES · Sumber Kanonik

> **Sumber resmi apa yang jadi acuan.** Daftar lengkap referensi yang dipakai membangun Canon ini. Setiap klaim teknis di Canon wajib bisa ditelusuri ke sumber di bawah. Di-ambil dari 2 repo referensi + 6 PDF enterprise + 4 txt.

---

## 1. Tiga Lapis Sumber

Canon ini disintesis dari 3 lapis sumber kanonik:

| Lapis | Sumber | Cakupan | Lokasi |
|---|---|---|---|
| 1 | **Anthropic-Canon Archive** | 86 artikel / 9 kategori (claude.com/blog, docs.anthropic.com, cookbook) | repo `Elfares24/Anthropic-Canon` |
| 2 | **Cloudflare Canonical Docs** | 10-layer docs (developers.cloudflare.com, blog.cloudflare.com) | repo `Elfares24/Cloudflare` |
| 3 | **PDF Enterprise** | 6 eBook/whitepaper resmi | uploaded_files |

---

## 2. Repo Referensi (Sudah Di-clone)

### Anthropic-Canon (`github.com/Elfares24/Anthropic-Canon.git`)
Arsip kanonik 86 artikel ekosistem Claude & Anthropic. Tiap artikel: ringkasan ID + kutipan EN verbatim + sumber resmi.

| Kategori | Artikel | Relevansi untuk AaaS |
|---|---|---|
| 01-agent-fundamentals | 5 | Pola arsitektur agen, multi-agent, MCP |
| 02-claude-code | 25 | Agentic coding, CLAUDE.md, subagents, dynamic workflows |
| 03-skills | 11 | Agent Skills (≈ sovereign skills), composing skills |
| 04-mcp | 5 | Model Context Protocol, connectors |
| 05-context-memory | 6 | Context management, prompt caching, memory |
| 06-managed-agents | 6 | Managed agents, dreaming, orchestration |
| 07-platform-api | 12 | Claude API, web search, computer use, structured outputs |
| 08-enterprise-security-legal | 10 | **Founder's Playbook, Building AI Agents, Zero Trust** ← paling kritis |
| 09-cowork-productivity | 6 | Claude Cowork deployment, productivity |

### Cloudflare Canonical Docs (`github.com/Elfares24/Cloudflare.git`)
Dokumentasi kanonik 10-layer ekosistem Cloudflare dalam Bahasa Indonesia.

| Lapis | Cakupan | Relevansi untuk AaaS |
|---|---|---|
| 00-overview | Ekosistem, taxonomy, jaringan | Konteks stack |
| 01-compute | Workers, Pages, Durable Objects, Containers | **Orkestrator & hosting** |
| 02-storage | D1, KV, R2, Vectorize, Queues | **Database & memori** |
| 03-ai | Workers AI, Agents SDK, AI Gateway, AI Search | **AI infra** |
| 04-network | DNS, CDN, Tunnel, Smart Routing | **Gerbang** |
| 05-security | WAF, Zero Trust, Bot, DDoS, API Shield | **Keamanan** |
| 06-media | Images, Stream, Realtime | (opsional) |
| 07-developer-tools | Wrangler, Bindings, Terraform, Observability | **DevOps** |
| 08-patterns | Pola arsitektur, stack agentic, RAG, durable exec | **Pola produksi** ← paling kritis |
| 09-referensi | Glosarium, prinsip canonical, sumber | **Prinsip Canon** |

---

## 3. PDF Enterprise (Sumber Paling Kritis)

| # | Dokumen | Tanggal | Penerbit | Kontribusi ke Canon |
|---|---|---|---|---|
| PDF-1 | **The Founder's Playbook: Building an AI-Native Startup** | 2026-05-14 | Anthropic | 4 fase startup (Idea/MVP/Launch/Scale) di-remap → [11-FOUNDERS-COMPASS], [09-PLAYBOOK] |
| PDF-2 | **The 2026 State of AI Agents Report** | 2026 | Anthropic | Benchmark produksi agen, ROI, adopsi → [02-PRD], [01-PING] |
| PDF-3 | **Building Effective AI Agents: Architecture Patterns** | 2026 | Anthropic | 6 pola arsitektur (prompt chaining, routing, parallelization, orchestrator-worker, evaluator-optimizer) → [04-ARCHITECTURE] |
| PDF-4 | **Building AI Agents for the Enterprise** | 2026-04-30 | Anthropic | 3 pilar transformasi, encoding institutional knowledge → [06-TEAM], Hermes |
| PDF-5 | **Zero Trust for AI Agents** | 2026-05-27 | Anthropic | Framework keamanan agen otonom → [13-ZERO-TRUST] |
| PDF-6 | **Deploying Claude Across Your Organization (Claude Cowork)** | 2026-04-29 | Anthropic | Maturity model 5 level adopsi → [09-PLAYBOOK], [06-TEAM] |

---

## 4. Artikel Canon Paling Direferensikan

### Dari Anthropic-Canon (path relatif repo):

| Artikel | Path | Pakai untuk |
|---|---|---|
| Founder's Playbook | `archive/08-enterprise-security-legal/founders-playbook-ai-native-startup.md` | 4 fase, exit criteria |
| Building AI Agents (enterprise) | `archive/08-enterprise-security-legal/building-ai-agents-for-the-enterprise.md` | 3 pilar transformasi |
| How enterprises building AI agents 2026 | `archive/08-enterprise-security-legal/how-enterprises-are-building-ai-agents-in-2026.md` | Tren produksi |
| Building AI agents for startups | `archive/08-enterprise-security-legal/building-ai-agents-for-startups.md` | Solo founder context |
| Zero Trust for AI agents | `archive/08-enterprise-security-legal/zero-trust-for-ai-agents.md` | Keamanan |
| Building multi-agent systems | `archive/01-agent-fundamentals/building-multi-agent-systems.md` | Kapan multi-agent |
| Multi-agent coordination patterns | `archive/01-agent-fundamentals/multi-agent-coordination-patterns.md` | 5 pola koordinasi |
| Common workflow patterns | `archive/01-agent-fundamentals/common-workflow-patterns-for-ai-agents.md` | Pola workflow |
| Building agents with Skills | `archive/03-skills/building-agents-with-skills.md` | Composing skills |
| Skills explained vs prompts/projects/MCP/subagents | `archive/03-skills/skills-explained-vs-prompts-projects-mcp-subagents.md` | Arsitektur skill |
| Complete guide to building skills | `archive/03-skills/complete-guide-to-building-skills.md` | Cara buat skill |
| Managed agents dreaming/outcomes/orchestration | `archive/06-managed-agents/managed-agents-dreaming-outcomes-orchestration.md` | Hermes dreaming |
| Built-in memory for managed agents | `archive/06-managed-agents/built-in-memory-for-managed-agents.md` | Memory pattern |
| Prompt caching with Claude | `archive/05-context-memory/prompt-caching-with-claude.md` | Hemat token |
| Context editing | `archive/05-context-memory/context-editing-docs.md` | Konteks management |
| Claude Cowork product guide | `archive/09-cowork-productivity/claude-cowork-product-guide.md` | Maturity model |
| Product development in agentic era | `archive/09-cowork-productivity/product-development-in-the-agentic-era.md` | Produk AI-native |

### Dari Cloudflare Canonical Docs (path relatif repo):

| Dokumen | Path | Pakai untuk |
|---|---|---|
| Stack Agentic (3 lapis) | `08-patterns/02-stack-agentic.md` | Arsitektur framework/harness/runtime |
| RAG dengan Vectorize + AI Search | `08-patterns/03-rag-vectorize.md` | Pipeline RAG |
| Durable Execution untuk Agent | `08-patterns/04-durable-execution.md` | Resume agen |
| Workers | `01-compute/01-workers.md` | Compute edge |
| Pages | `01-compute/02-pages.md` | Hosting frontend |
| Durable Objects | `01-compute/03-durable-objects.md` | State persisten (opsional) |
| D1 | `02-storage/01-d1.md` | Database transaksi |
| KV | `02-storage/02-kv.md` | Brankas secret |
| Vectorize | `02-storage/04-vectorize.md` | Memori vektor |
| Agents SDK | `03-ai/02-agents-sdk.md` | Agent runtime |
| AI Gateway | `03-ai/03-ai-gateway.md` | Proksi LLM |
| Cloudflare One / Zero Trust | `05-security/02-cloudflare-one.md` | Gerbang aman |
| WAF & Rate Limiting | `05-security/01-waf.md` | Rate limit |
| Wrangler CLI | `07-developer-tools/01-wrangler.md` | Deploy tooling |
| Bindings | `07-developer-tools/02-bindings.md` | Binding D1/KV/Vectorize |
| Observability | `07-developer-tools/04-observability.md` | Monitoring |
| Prinsip Canonical | `09-referensi/02-prinsip-canonical.md` | Aturan tulis Canon |

---

## 5. Sumber Eksternal (Dokumentasi Resmi)

| Komponen | Dokumentasi Resmi |
|---|---|
| Cloudflare Workers | https://developers.cloudflare.com/workers/ |
| Cloudflare Pages | https://developers.cloudflare.com/pages/ |
| Cloudflare D1 | https://developers.cloudflare.com/d1/ |
| Cloudflare Vectorize | https://developers.cloudflare.com/vectorize/ |
| Cloudflare KV | https://developers.cloudflare.com/kv/ |
| LangGraph.js | https://langchain-ai.github.io/langgraphjs/ |
| Upstash Redis | https://upstash.com/docs/redis |
| Cohere Rerank | https://docs.cohere.com/v2/rerank |
| Jina AI Reader | https://jina.ai/reader |
| OpenRouter | https://openrouter.ai/docs |
| Langfuse | https://langfuse.com/docs |
| Lemon Squeezy | https://docs.lemonsqueezy.com |
| Resend | https://resend.com/docs |
| Anthropic API | https://docs.anthropic.com |
| Model Context Protocol | https://modelcontextprotocol.io |

---

## 6. Sumber Upload (4 txt + skill pack)

| File | Konten | Kontribusi |
|---|---|---|
| `pounderr.q.q.q.q.q.txt` | Panduan Solo + AI (4 fase, Founder+Mandor AI) | [09-PLAYBOOK] mindset + 4 fase |
| `cloudflare.agntcc.q.q.q.q.q.txt` | Matriks stack hybrid $0 + wrangler.toml | [05-STACK] matriks + manifest |
| `xloudflare.stckl.agntcc.q.q.q..q.txt` | God-Tier expansion (Upstash/Cohere/Jina) + kode integrasi | [04-ARCH] alur RAG, [05-STACK] justifikasi |
| `cloudflaree.agntcc.q.q.q.q.txt` | Daftar 36 skill sovereign | [06-TEAM] inventaris role |
| `sovereign-*.zip` (36) | Skill pack sovereign (master-boot, team-boot, C-Suite, squads, dll) | [06-TEAM] kontrak role, [09-PLAYBOOK] workflow |

---

## 7. Cara Sitasi di Canon

- Klaim dari Anthropic blog: `(sumber: claude.com/blog/<slug>, 2026)` atau path relatif repo
- Klaim dari Cloudflare docs: `(sumber: developers.cloudflare.com/<path>)` atau path relatif repo
- Klaim dari PDF: `(sumber: PDF-<n>, <nama dokumen>, hal. <x>)`
- Klaim dari txt upload: `(sumber: <filename>)`
- Tag penelusuran: `[cXXXXX]` untuk referensi internal ber-no

---

## 8. Audit Link (Di-warisi dari Anthropic-Canon)

Anthropic-Canon telah audit 86 URL sumber (2026-06-18):
- 31 URL OK (docs.anthropic.com, modelcontextprotocol.io, github.com)
- 55 URL mati (HTTP 404 — migrasi anthropic.com/news → claude.com/blog)
- 55/55 berhasil di-remap ke URL resmi hidup via sitemap matching + curl verify

> Tidak ada link ditinggalkan mati. Canon ini mewarisi URL yang sudah ter-verify.

---

## 9. Sumber untuk Riset Lanjutan (Batch 2+)

| Topik | Sumber |
|---|---|
| CrewAI multi-agent | `sovereign-crewai-swarm` skill + crewai.com docs |
| LangGraph state machine | `sovereign-langgraph-statemachine` skill + langgraphjs docs |
| Computer/browser use | Anthropic `07-platform-api/best-practices-for-computer-and-browser-use.md` |
| Dynamic workflows | Anthropic `02-claude-code/introducing-dynamic-workflows.md` |
| Prompt caching optimal | Anthropic `05-context-memory/prompt-caching-with-claude.md` |
| Managed agents schedule/vaults | Anthropic `06-managed-agents/managed-agents-schedule-and-vaults.md` |
| Enterprise GTM with Claude | Anthropic `02-claude-code/how-one-seller-rebuilt-team-workflows.md` |

---

*Referensi ini hidup. Setiap sumber baru yang dipakai = tambah ke dokumen + commit. Jangan klaim tanpa rujukan — itu melanggar Prinsip Canonical #1.*
