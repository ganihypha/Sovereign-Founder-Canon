import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { jsxRenderer } from 'hono/jsx-renderer'

// Canon document manifest — Single Source of Truth index
const CANON_DOCS = [
  { num: '00', slug: '00-SSOT', title: 'SSOT · Single Source of Truth', layer: 'Meta', desc: 'Paspor tunggal: index & sumber kebenaran semua keputusan', icon: 'fa-book', tone: 'indigo' },
  { num: '01', slug: '01-PING', title: 'PING · Heartbeat Status', layer: 'Status', desc: 'Heartbeat proyek — baca pertama tiap sesi', icon: 'fa-heart-pulse', tone: 'rose' },
  { num: '02', slug: '02-PRD', title: 'PRD · Product Requirements', layer: 'Produk', desc: 'Apa yang dibangun & untuk siapa', icon: 'fa-bullseye', tone: 'emerald' },
  { num: '03', slug: '03-DESIGN', title: 'DESIGN · UX & Alur Pengguna', layer: 'UX/UI', desc: 'Tampilan, layout, journey klien', icon: 'fa-palette', tone: 'sky' },
  { num: '04', slug: '04-ARCHITECTURE', title: 'ARCHITECTURE · Alur Data & Agen', layer: 'Sistem', desc: 'Bagaimana request → orchestrator → agen → output', icon: 'fa-sitemap', tone: 'amber' },
  { num: '05', slug: '05-STACK', title: 'STACK · Matriks Hybrid Cloudflare', layer: 'Infra', desc: '10 komponen, biaya $0/bln, wrangler.toml', icon: 'fa-layer-group', tone: 'orange' },
  { num: '06', slug: '06-TEAM-AGENTS', title: 'TEAM-AGENTS · 16 Role AI', layer: 'Organisasi', desc: 'CoFounder→C-Suite→Squads→Specialists→Claw→Hermes', icon: 'fa-users-gear', tone: 'violet' },
  { num: '07', slug: '07-TODO', title: 'TODO · Backlog Eksekusi', layer: 'Eksekusi', desc: 'Daftar tugas + role + dependensi + prioritas', icon: 'fa-list-check', tone: 'teal' },
  { num: '08', slug: '08-SPRINT', title: 'SPRINT · Perencanaan 2-Mingguan', layer: 'Perencanaan', desc: 'Fokus sprint aktif + arsip rolling', icon: 'fa-flag-checkered', tone: 'lime' },
  { num: '09', slug: '09-PLAYBOOK', title: 'PLAYBOOK · Founder + Mandor AI', layer: 'Metode', desc: 'Workflow harian: boot→ping→sprint→route→verify→dream', icon: 'fa-compass-drafting', tone: 'cyan' },
  { num: '10', slug: '10-REFERENCES', title: 'REFERENCES · Sumber Kanonik', layer: 'Kanonik', desc: '86 artikel Anthropic + 10-layer Cloudflare + 6 PDF', icon: 'fa-book-bookmark', tone: 'slate' },
  { num: '11', slug: '11-FOUNDERS-COMPASS', title: "FOUNDER'S COMPASS · 4 Fase", layer: 'Strategi', desc: 'Idea→MVP→Launch→Scale di-remap untuk AaaS 2026', icon: 'fa-route', tone: 'fuchsia' },
  { num: '12', slug: '12-FEATURES', title: 'FEATURES · Daftar Fitur MoSCoW', layer: 'Produk', desc: 'Must/Should/Could/Won’t + fase rilis', icon: 'fa-cubes', tone: 'green' },
  { num: '13', slug: '13-ZERO-TRUST', title: 'ZERO-TRUST · Keamanan Agen', layer: 'Keamanan', desc: 'Never trust, always verify — framework agen otonom', icon: 'fa-shield-halved', tone: 'red' },
  { num: '14', slug: '14-GLOSSARY', title: 'GLOSSARY · Glosarium Istilah', layer: 'Bahasa', desc: 'Istilah teknis & singkatan A→Z', icon: 'fa-spell-check', tone: 'blue' },
  { num: '15', slug: '15-RUNBOOKS', title: 'RUNBOOKS · Panduan Operasional', layer: 'Operasional', desc: 'Runbook step-by-step per fase (Idea→MVP→Launch→Scale) + DoD', icon: 'fa-list-ol', tone: 'pink' },
  { num: '16', slug: '16-API-SPEC', title: 'API-SPEC · Endpoint AaaS', layer: 'Operasional', desc: 'Kontrak REST: auth, task, webhook, error code, rate limit', icon: 'fa-plug-circle-bolt', tone: 'yellow' },
  { num: '17', slug: '17-PROMPT-TEMPLATES', title: 'PROMPT-TEMPLATES · 16 Role', layer: 'Operasional', desc: 'System prompt siap-pakai per role (Co-Founder→C-Suite→Hermes)', icon: 'fa-message', tone: 'purple' },
]

const TONES: Record<string, string> = {
  indigo: 'from-indigo-500 to-indigo-700',
  rose: 'from-rose-500 to-rose-700',
  emerald: 'from-emerald-500 to-emerald-700',
  sky: 'from-sky-500 to-sky-700',
  amber: 'from-amber-500 to-amber-700',
  orange: 'from-orange-500 to-orange-700',
  violet: 'from-violet-500 to-violet-700',
  teal: 'from-teal-500 to-teal-700',
  lime: 'from-lime-500 to-lime-700',
  cyan: 'from-cyan-500 to-cyan-700',
  slate: 'from-slate-500 to-slate-700',
  fuchsia: 'from-fuchsia-500 to-fuchsia-700',
  green: 'from-green-500 to-green-700',
  red: 'from-red-500 to-red-700',
  blue: 'from-blue-500 to-blue-700',
  pink: 'from-pink-500 to-pink-700',
  yellow: 'from-yellow-500 to-yellow-600',
  purple: 'from-purple-500 to-purple-700',
}

const app = new Hono()

app.use('/api/*', cors())

// ============ LAYOUT (shared shell) ============
function Shell({ title, children, active }: { title: string; children: any; active?: string }) {
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} · Sovereign Founder Canon</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script>
          {`tailwind.config = { theme: { extend: { fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] } } } }`}
        </script>
      </head>
      <body class="font-sans bg-slate-950 text-slate-200 min-h-screen antialiased">
        {/* Top nav */}
        <header class="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
            <a href="/" class="flex items-center gap-2.5 group">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition">
                <i class="fas fa-crown text-white text-sm"></i>
              </div>
              <div class="leading-tight">
                <div class="font-bold text-white text-sm tracking-tight">Sovereign Founder</div>
                <div class="text-[10px] text-slate-400 uppercase tracking-widest">Canon Hub</div>
              </div>
            </a>
            <nav class="ml-auto flex items-center gap-1 text-sm">
              <a href="/" class={`px-3 py-1.5 rounded-lg transition ${active === 'home' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}>
                <i class="fas fa-grid-2 mr-1.5 text-xs"></i>Dokumen
              </a>
              <a href="/#stack" class="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition">
                <i class="fas fa-layer-group mr-1.5 text-xs"></i>Stack
              </a>
              <a href="/#team" class="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition">
                <i class="fas fa-users-gear mr-1.5 text-xs"></i>Tim
              </a>
              <a href="/canon/00-SSOT" class="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition">
                <i class="fas fa-book mr-1.5 text-xs"></i>SSOT
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer class="border-t border-slate-800 mt-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center text-xs text-slate-500">
            <p>Sovereign Founder Canon · Solo + Full AI Team = Agent-as-a-Service</p>
            <p class="mt-1">Dibekukan 2026-06-18 · Stack hybrid Cloudflare · <span class="text-slate-400">Rp 0.00 / bulan</span></p>
          </div>
        </footer>
      </body>
    </html>
  )
}

// ============ HOME ============
app.get('/', (c) => {
  return c.html(
    <Shell title="Canon Hub" active="home">
      {/* Hero */}
      <section class="relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-slate-950 to-violet-950/30"></div>
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"></div>
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-300 mb-6">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Canon v1.0 · Frozen 2026-06-18
          </div>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            <span class="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Sovereign Founder</span>
            <br />Canon Docs
          </h1>
          <p class="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Sumber kebenaran tunggal untuk membangun startup <strong class="text-white">Agent-as-a-Service</strong> sebagai solo founder dengan tim agen AI penuh, di atas stack hybrid Cloudflare berbiaya <strong class="text-emerald-400">Rp 0.00 / bulan</strong>.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="/canon/00-SSOT" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:scale-[1.02] transition">
              <i class="fas fa-book"></i> Mulai dari SSOT
            </a>
            <a href="/canon/09-PLAYBOOK" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm hover:bg-slate-700 transition">
              <i class="fas fa-compass-drafting"></i> Playbook Founder
            </a>
          </div>
          {/* Quick stats */}
          <div class="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { k: '15', v: 'Dokumen Canon', i: 'fa-book' },
              { k: '16', v: 'Role Agen AI', i: 'fa-users-gear' },
              { k: '10', v: 'Komponen Stack $0', i: 'fa-layer-group' },
              { k: '4', v: 'Fase Startup', i: 'fa-route' },
            ].map((s) => (
              <div class="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 backdrop-blur">
                <div class="flex items-center gap-2 text-slate-400 text-xs mb-1"><i class={`fas ${s.i}`}></i>{s.v}</div>
                <div class="text-3xl font-extrabold text-white">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctrine banner */}
      <section class="max-w-7xl mx-auto px-4 sm:px-6 -mt-4">
        <div class="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900/40 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
              <i class="fas fa-crown text-amber-400"></i>
            </div>
            <div>
              <div class="font-semibold text-white text-sm">Pola Pikir: Founder + Mandor AI</div>
              <div class="text-xs text-slate-400">Anda konduktor orkestra, AI eksekutor teknis. Fokus: visi, validasi, keputusan.</div>
            </div>
          </div>
          <div class="sm:ml-auto flex flex-wrap gap-2 text-[11px]">
            {['Credit-aware', 'Zero Trust', 'HITL critical', 'Verify', 'Memory', 'Aturan Zenith', 'D-1 Truth-Lock'].map((g) => (
              <span class="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">{g}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Canon grid */}
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div class="flex items-end justify-between mb-6">
          <div>
            <h2 class="text-2xl font-bold text-white">Peta Canon · 15 Dokumen</h2>
            <p class="text-sm text-slate-400 mt-1">Baca berurutan untuk onboarding · lompat langsung saat operasional</p>
          </div>
          <div class="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <i class="fas fa-circle-info"></i> Klik kartu untuk membaca
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CANON_DOCS.map((doc) => (
            <a href={`/canon/${doc.slug}`} class="group relative rounded-2xl bg-slate-900 border border-slate-800 p-5 hover:border-slate-600 hover:bg-slate-900/80 transition overflow-hidden">
              <div class={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${TONES[doc.tone]} opacity-10 group-hover:opacity-20 blur-2xl transition`}></div>
              <div class="relative flex items-start gap-4">
                <div class={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${TONES[doc.tone]} flex items-center justify-center shadow-lg`}>
                  <i class={`fas ${doc.icon} text-white text-lg`}></i>
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-[10px] font-bold text-slate-500 tabular-nums">#{doc.num}</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase tracking-wider">{doc.layer}</span>
                  </div>
                  <h3 class="font-semibold text-white text-sm leading-snug group-hover:text-white">{doc.title}</h3>
                  <p class="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">{doc.desc}</p>
                </div>
              </div>
              <div class="relative mt-4 flex items-center justify-end text-xs text-slate-500 group-hover:text-indigo-400 transition">
                Baca dokumen <i class="fas fa-arrow-right ml-1.5 group-hover:translate-x-0.5 transition"></i>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Stack preview */}
      <section id="stack" class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h2 class="text-2xl font-bold text-white mb-1">Stack Hybrid Cloudflare · <span class="text-emerald-400">$0.00/bln</span></h2>
        <p class="text-sm text-slate-400 mb-6">Titik puncak arsitektur agentic era — aturan Zenith: jangan tambah komponen.</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { n: 'Cloudflare Pages', i: 'fa-globe', r: 'Gerbang & CDN' },
            { n: 'Workers + LangGraph', i: 'fa-microchip', r: 'Orkestrator' },
            { n: 'Upstash Redis', i: 'fa-bolt', r: 'Session locker' },
            { n: 'Vectorize', i: 'fa-brain', r: 'Memori RAG' },
            { n: 'D1 SQL', i: 'fa-database', r: 'Transaksi' },
            { n: 'Cohere Rerank', i: 'fa-gavel', r: 'Hakim halusinasi' },
            { n: 'Jina Reader', i: 'fa-file-import', r: 'Ingesti data' },
            { n: 'OpenRouter', i: 'fa-network-wired', r: 'Otak makro' },
            { n: 'Langfuse', i: 'fa-video', r: 'Audit CCTV' },
            { n: 'Lemon Squeezy', i: 'fa-credit-card', r: 'Pembayaran' },
          ].map((s) => (
            <div class="rounded-xl bg-slate-900 border border-slate-800 p-3.5 hover:border-slate-600 transition">
              <div class="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center mb-2.5">
                <i class={`fas ${s.i} text-indigo-400 text-sm`}></i>
              </div>
              <div class="text-xs font-semibold text-white leading-tight">{s.n}</div>
              <div class="text-[11px] text-slate-500 mt-0.5">{s.r}</div>
            </div>
          ))}
        </div>
        <div class="mt-4">
          <a href="/canon/05-STACK" class="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-medium">
            Lihat matriks lengkap & wrangler.toml <i class="fas fa-arrow-right text-xs"></i>
          </a>
        </div>
      </section>

      {/* Team preview */}
      <section id="team" class="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16">
        <h2 class="text-2xl font-bold text-white mb-1">Tim Agen AI · 16 Role · 5 Lapis</h2>
        <p class="text-sm text-slate-400 mb-6">Role-switching terstruktur — 1 agent memerankan "topi" yang tepat per task.</p>
        <div class="space-y-2.5">
          {[
            { l: 'L0', n: 'Founder (Anda)', d: 'Konduktor, visi, keputusan strategis, HITL', c: 'border-amber-500/40 bg-amber-500/5' },
            { l: 'L0.5', n: 'Co-Founder Agent', d: 'Chief-of-staff, memimpin rapat C-Suite', c: 'border-indigo-500/40 bg-indigo-500/5' },
            { l: 'L1', n: 'Orchestrator', d: 'Control plane, routing task → role', c: 'border-violet-500/40 bg-violet-500/5' },
            { l: 'L2', n: 'C-Suite (5)', d: 'CTO · CMO · CPO · CFO · COO', c: 'border-sky-500/40 bg-sky-500/5' },
            { l: 'L3', n: 'Squads (5)', d: 'Engineering · Product · Marketing · Sales-CS · OpsFinance', c: 'border-emerald-500/40 bg-emerald-500/5' },
            { l: 'L4', n: 'Specialists', d: 'Legal, PDP, Security, Data', c: 'border-rose-500/40 bg-rose-500/5' },
            { l: 'L5a', n: 'Claw Actuation', d: 'Outbound WA/email ⚠️ HITL wajib', c: 'border-orange-500/40 bg-orange-500/5' },
            { l: 'L5b', n: 'Hermes Memory', d: 'Ingatan korporat, pelajaran, dreaming', c: 'border-fuchsia-500/40 bg-fuchsia-500/5' },
          ].map((t) => (
            <div class={`flex items-center gap-4 rounded-xl border ${t.c} px-4 py-3`}>
              <span class="shrink-0 w-12 text-center text-xs font-bold text-slate-300 tabular-nums">{t.l}</span>
              <div class="min-w-0">
                <div class="text-sm font-semibold text-white">{t.n}</div>
                <div class="text-xs text-slate-400">{t.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div class="mt-4">
          <a href="/canon/06-TEAM-AGENTS" class="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-medium">
            Lihat kontrak 16 role (Mandate · I/O · KPI · HITL · Guardrails) <i class="fas fa-arrow-right text-xs"></i>
          </a>
        </div>
      </section>
    </Shell>
  )
})

// ============ CANON READER ============
app.get('/canon/:slug', (c) => {
  const slug = c.req.param('slug')
  const doc = CANON_DOCS.find((d) => d.slug === slug)
  if (!doc) {
    return c.html(
      <Shell title="404">
        <div class="max-w-2xl mx-auto px-4 py-24 text-center">
          <i class="fas fa-ghost text-5xl text-slate-700 mb-4"></i>
          <h1 class="text-2xl font-bold text-white">Dokumen tidak ditemukan</h1>
          <p class="text-slate-400 mt-2 mb-6">Canon <code class="text-indigo-400">{slug}</code> belum ditulis.</p>
          <a href="/" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-white text-sm hover:bg-slate-700">
            <i class="fas fa-arrow-left"></i> Kembali ke Canon Hub
          </a>
        </div>
      </Shell>,
      404,
    )
  }
  const tone = TONES[doc.tone]
  return c.html(
    <Shell title={doc.title}>
      {/* Doc header */}
      <div class="border-b border-slate-800 bg-slate-900/40">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6">
          <a href="/" class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-4">
            <i class="fas fa-arrow-left text-[10px]"></i> Canon Hub
          </a>
          <div class="flex items-start gap-4">
            <div class={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${tone} flex items-center justify-center shadow-lg`}>
              <i class={`fas ${doc.icon} text-white text-xl`}></i>
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-[10px] font-bold text-slate-500 tabular-nums">#{doc.num}</span>
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase tracking-wider">{doc.layer}</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{doc.title}</h1>
              <p class="text-sm text-slate-400 mt-1">{doc.desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Doc body — markdown fetched & rendered client-side */}
      <article class="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div id="md-loading" class="flex items-center gap-3 text-slate-500 text-sm py-12">
          <i class="fas fa-circle-notch fa-spin"></i> Memuat dokumen…
        </div>
        <div id="md-error" class="hidden rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 px-4 py-3 text-sm">
          <i class="fas fa-triangle-exclamation mr-2"></i>Gagal memuat. <a href={`/canon/${doc.slug}.md`} class="underline">Buka markdown mentah</a>
        </div>
        <div id="md-body" class="prose-canon hidden"></div>

        {/* Footer nav */}
        <div class="mt-12 pt-6 border-t border-slate-800 flex items-center justify-between text-sm">
          {(() => {
            const idx = CANON_DOCS.findIndex((d) => d.slug === doc.slug)
            const prev = idx > 0 ? CANON_DOCS[idx - 1] : null
            const next = idx < CANON_DOCS.length - 1 ? CANON_DOCS[idx + 1] : null
            return (
              <div class="flex items-center justify-between w-full gap-3">
                {prev ? (
                  <a href={`/canon/${prev.slug}`} class="group flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 transition">
                    <i class="fas fa-arrow-left text-slate-500 group-hover:text-white text-xs"></i>
                    <span class="text-slate-400 group-hover:text-white text-xs">#{prev.num} {prev.title.split('·')[0].trim()}</span>
                  </a>
                ) : <span></span>}
                {next ? (
                  <a href={`/canon/${next.slug}`} class="group flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 transition">
                    <span class="text-slate-400 group-hover:text-white text-xs">#{next.num} {next.title.split('·')[0].trim()}</span>
                    <i class="fas fa-arrow-right text-slate-500 group-hover:text-white text-xs"></i>
                  </a>
                ) : <span></span>}
              </div>
            )
          })()}
        </div>
      </article>

      {/* marked.js + render */}
      <script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
      <script>{`
        (async () => {
          const body = document.getElementById('md-body');
          const loading = document.getElementById('md-loading');
          const err = document.getElementById('md-error');
          try {
            const res = await fetch('/md/${doc.slug}.md');
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const md = await res.text();
            marked.setOptions({ gfm: true, breaks: false, headerIds: true });
            body.innerHTML = marked.parse(md);
            loading.style.display = 'none';
            body.classList.remove('hidden');
            // scroll to hash if present
            if (location.hash) {
              const el = document.querySelector(location.hash);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          } catch (e) {
            loading.style.display = 'none';
            err.classList.remove('hidden');
            console.error(e);
          }
        })();
      `}</script>
    </Shell>,
  )
})

// ============ HEALTH ============
app.get('/api/health', (c) =>
  c.json({ ok: true, service: 'sovereign-founder-canon-hub', docs: CANON_DOCS.length, frozen: '2026-06-18' }),
)

export default app
