import Badge from '../components/ui/Badge.jsx'

// ── Feature card data ──────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: '⚡',
    color: 'bg-brand-400/10 text-brand-300',
    title: 'Live Preview',
    desc:  'See your resume update in real-time as you type. Zero lag, zero guesswork.',
  },
  {
    icon: '🎯',
    color: 'bg-sky-400/10 text-sky-300',
    title: 'ATS Optimized',
    desc:  'Clean text-only formatting that passes every Applicant Tracking System reliably.',
  },
  {
    icon: '🔗',
    color: 'bg-emerald-400/10 text-emerald-300',
    title: 'Clickable Links',
    desc:  'Project titles, certifications, and profiles become live hyperlinks in your PDF.',
  },
  {
    icon: '📄',
    color: 'bg-amber-400/10 text-amber-300',
    title: 'PDF Export',
    desc:  'Download a pixel-perfect, single-page PDF with preserved typography and layout.',
  },
  {
    icon: '🗂️',
    color: 'bg-rose-400/10 text-rose-300',
    title: 'Custom Sections',
    desc:  'Add Achievements, Hackathons, Publications — any section your profile needs.',
  },
  {
    icon: '💾',
    color: 'bg-violet-400/10 text-violet-300',
    title: 'Auto-Save',
    desc:  'Your resume saves automatically to your browser. Pick up exactly where you left off.',
  },
]

// ── Steps data ─────────────────────────────────────────────────────────────
const STEPS = [
  { number: '01', title: 'Fill your details',  desc: 'Enter your info in the structured editor. Each section is clean and focused.' },
  { number: '02', title: 'Watch it build',     desc: 'The live preview updates instantly. See your resume take shape in real-time.' },
  { number: '03', title: 'Download your PDF',  desc: 'One click exports a recruiter-ready, ATS-friendly PDF with clickable links.' },
]

export default function Landing({ navigate }) {
  return (
    <div className="overflow-x-hidden">

      {/* ══════════════ HERO ══════════════════════════════════════════════ */}
      <section className="relative min-h-[calc(100vh-56px)] flex items-center justify-center px-5 pt-16 pb-24 overflow-hidden">

        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px]
                          bg-brand-400/[0.07] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px]
                          bg-sky-400/[0.05] rounded-full blur-3xl" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative text-center max-w-3xl mx-auto animate-fade-in">

          {/* Live badge */}
          <div className="flex justify-center mb-7">
            <Badge variant="brand" size="md" dot>
              ATS-Optimized Resume Builder — Free to Use
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-[clamp(32px,5.5vw,62px)] leading-[1.12] tracking-tight text-white mb-6">
            Build Professional{' '}
            <span className="text-gradient">ATS-Friendly</span>
            <br />Resumes Instantly
          </h1>

          {/* Subheading */}
          <p className="text-[clamp(15px,1.8vw,18px)] text-white/50 leading-relaxed max-w-xl mx-auto mb-10">
            Create modern resumes with live preview, professional formatting,
            and smart organisation — built for students and developers.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => navigate('builder')}
              className="btn-primary px-7 py-3 text-[15px] glow-brand"
            >
              Start Building — It's Free
              <ArrowRight />
            </button>
            <button
              onClick={() => navigate('templates')}
              className="btn-ghost px-6 py-3 text-[15px]"
            >
              View Templates
            </button>
          </div>

          {/* Social proof strip */}
          <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
            {[
              { value: '4 Templates',    label: 'ATS-ready layouts'     },
              { value: '100% Free',      label: 'No signup required'    },
              { value: 'Instant PDF',    label: 'One-click export'       },
            ].map(item => (
              <div key={item.value} className="text-center">
                <p className="text-sm font-semibold text-white/80">{item.value}</p>
                <p className="text-[11px] text-white/35 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FEATURES ══════════════════════════════════════════ */}
      <section id="features" className="py-24 px-5 max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <Badge variant="default" size="md" className="mb-4">Features</Badge>
          <h2 className="font-display text-[clamp(26px,3.5vw,40px)] font-semibold text-white mt-3 mb-4 tracking-tight">
            Everything you need to land the job
          </h2>
          <p className="text-white/45 text-base max-w-lg mx-auto leading-relaxed">
            Designed for developers and students who want results — not design headaches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(f => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* ══════════════ HOW IT WORKS ══════════════════════════════════════ */}
      <section className="py-24 px-5 max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="font-display text-[clamp(24px,3vw,38px)] font-semibold text-white mb-4 tracking-tight">
            From blank page to PDF in minutes
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            No learning curve. No design skills needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="card p-6 relative group hover:border-brand-400/25 transition-colors duration-300"
            >
              {/* Step number */}
              <span className="font-mono text-4xl font-bold text-white/[0.04] absolute top-4 right-5 select-none">
                {step.number}
              </span>
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-white/10 z-10" />
              )}
              <div className="w-8 h-8 rounded-lg bg-brand-400/15 flex items-center justify-center mb-4">
                <span className="text-brand-300 text-sm font-bold font-mono">{step.number}</span>
              </div>
              <h3 className="text-sm font-semibold text-white/85 mb-2">{step.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ CTA BANNER ════════════════════════════════════════ */}
      <section className="py-20 px-5">
        <div className="max-w-2xl mx-auto text-center card p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-400/[0.06] to-sky-400/[0.04] pointer-events-none" />
          <h2 className="relative font-display text-[clamp(22px,3vw,34px)] font-semibold text-white mb-4 tracking-tight">
            Your next role starts with a great resume
          </h2>
          <p className="relative text-white/45 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Join students and developers who use Abuzzz to build clean,
            recruiter-ready resumes in minutes.
          </p>
          <button
            onClick={() => navigate('builder')}
            className="relative btn-primary px-8 py-3 text-[15px]"
          >
            Build My Resume Now
            <ArrowRight />
          </button>
        </div>
      </section>

      {/* ══════════════ FOOTER ════════════════════════════════════════════ */}
      <footer className="border-t border-white/[0.06] py-8 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-display font-bold text-sm text-gradient">Abuzzz Resume Builder</span>
          <p className="text-xs text-white/25 text-center">
            © {new Date().getFullYear()} Abuzzz. Built for students &amp; developers.
          </p>
          <p className="text-xs text-white/20">abuzzzresume.vercel.app</p>
        </div>
      </footer>

    </div>
  )
}

// ── Sub-components ─────────────────────────────────────────────────────────
function FeatureCard({ icon, color, title, desc }) {
  return (
    <div className="card p-5 group hover:border-white/[0.12] transition-all duration-200">
      <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center text-lg mb-4`}>
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-white/85 mb-1.5">{title}</h3>
      <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
    </div>
  )
}

function ArrowRight() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

