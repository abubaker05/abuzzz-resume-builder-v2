// export default function Templates({ navigate }) {

//   const templates = [
//     {
//       id: 1,
//       name: "Modern ATS",
//       desc: "Clean ATS-friendly layout for software and IT roles.",
//     },
//     {
//       id: 2,
//       name: "Minimal Pro",
//       desc: "Simple professional resume for freshers and internships.",
//     },
//     {
//       id: 3,
//       name: "Developer Dark",
//       desc: "Modern developer-focused resume design.",
//     },
//     {
//       id: 4,
//       name: "Corporate Elite",
//       desc: "Professional enterprise-style resume template.",
//     },
//   ]

//   return (
//     <div className="min-h-screen bg-[#0a0a0f] text-white px-6 py-20">

//       <div className="max-w-7xl mx-auto">

//         {/* Heading */}
//         <div className="text-center mb-16">

//           <h1 className="text-5xl font-bold mb-4">
//             Resume Templates
//           </h1>

//           <p className="text-gray-400 text-lg">
//             Choose a professional ATS-friendly template.
//           </p>

//         </div>

//         {/* Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {templates.map((template) => (

//             <div
//               key={template.id}
//               className="bg-[#151520] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500 transition duration-300"
//             >

//               {/* Preview */}
//               <div className="h-[320px] bg-white flex items-center justify-center text-black font-bold text-xl">
//                 Resume Preview
//               </div>

//               {/* Content */}
//               <div className="p-6">

//                 <h2 className="text-2xl font-semibold mb-3">
//                   {template.name}
//                 </h2>

//                 <p className="text-gray-400 text-sm leading-relaxed mb-6">
//                   {template.desc}
//                 </p>

//                 <button
//                   onClick={() => navigate && navigate('builder')}
//                   className="w-full bg-purple-600 hover:bg-purple-700 transition py-3 rounded-lg font-medium"
//                 >
//                   Use Template
//                 </button>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </div>
//   )
// }


/**
 * Templates.jsx
 * ─────────────
 * Showcases the 4 available ATS resume templates
 * with visual previews and a "Use Template" CTA.
 */

import Badge from '../components/ui/Badge.jsx'

const TEMPLATES = [
  {
    id:          'minimal',
    name:        'Minimal ATS',
    tag:         'Recommended',
    tagVariant:  'success',
    desc:        'Perfectly clean, zero-decoration layout. The safest choice for any ATS system. Used by thousands of successful applicants.',
    accent:      '#1a1a1a',
    features:    ['Max ATS compatibility', 'Times New Roman serif', 'Black headings', 'Best for all industries'],
  },
  {
    id:          'developer',
    name:        'Developer',
    tag:         'Popular for Tech',
    tagVariant:  'brand',
    desc:        'Slightly styled for tech roles at startups and product companies. Blue accent headings stand out while remaining ATS-safe.',
    accent:      '#0369a1',
    features:    ['Blue section headings', 'Tech-role focused', 'ATS compatible', 'Clean & modern feel'],
  },
  {
    id:          'corporate',
    name:        'Corporate',
    tag:         'Professional',
    tagVariant:  'warning',
    desc:        'Warm, formal tone with dark-brown accents. Ideal for finance, consulting, law, and enterprise roles.',
    accent:      '#7c2d12',
    features:    ['Brown accent headings', 'Formal & authoritative', 'Great for MNCs', 'Classic serif layout'],
  },
  {
    id:          'modern',
    name:        'Modern Clean',
    tag:         'Creative Tech',
    tagVariant:  'info',
    desc:        'Subtle green accents give this layout a fresh, contemporary look. Great for product, design, and creative-tech roles.',
    accent:      '#065f46',
    features:    ['Emerald section headings', 'Contemporary feel', 'Product & design roles', 'Clean proportions'],
  },
]

export default function Templates({ navigate }) {
  return (
    <div className="min-h-[calc(100vh-56px)] pt-14 pb-24">

      {/* ── Header ── */}
      <div className="max-w-5xl mx-auto px-5 pt-16 pb-12 text-center">
        <Badge variant="default" size="md" className="mb-4">Templates</Badge>
        <h1 className="font-display text-[clamp(28px,4vw,46px)] font-semibold text-white mt-3 mb-4 tracking-tight">
          ATS-Optimized Layouts
        </h1>
        <p className="text-white/45 text-base max-w-lg mx-auto leading-relaxed">
          All templates export as clean, recruiter-friendly PDFs.
          Pick a style — switch anytime inside the builder.
        </p>
      </div>

      {/* ── Template grid ── */}
      <div className="max-w-5xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TEMPLATES.map(t => (
          <TemplateCard
            key={t.id}
            template={t}
            onUse={() => navigate('builder')}
          />
        ))}
      </div>

      {/* ── Bottom CTA ── */}
      <div className="max-w-5xl mx-auto px-5 mt-14 text-center">
        <p className="text-white/30 text-sm mb-4">
          Can't decide? Start with <span className="text-white/50">Minimal ATS</span> — you can switch templates anytime inside the builder.
        </p>
        <button
          onClick={() => navigate('builder')}
          className="btn-primary px-8 py-3 text-[15px]"
        >
          Open Resume Builder
        </button>
      </div>
    </div>
  )
}

// ── Template card ──────────────────────────────────────────────────────────
function TemplateCard({ template, onUse }) {
  const { name, tag, tagVariant, desc, accent, features } = template

  return (
    <div className="card overflow-hidden group hover:border-white/[0.14] transition-all duration-300">

      {/* Visual preview mockup */}
      <div className="bg-white p-5 border-b border-white/[0.07] relative overflow-hidden h-44">
        <ResumeMockup accent={accent} />
      </div>

      {/* Card body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-base font-semibold text-white">{name}</h3>
          <Badge variant={tagVariant} size="sm">{tag}</Badge>
        </div>

        <p className="text-xs text-white/40 leading-relaxed mb-4">{desc}</p>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {features.map(f => (
            <span
              key={f}
              className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-white/35"
            >
              {f}
            </span>
          ))}
        </div>

        <button
          onClick={onUse}
          className="w-full btn-ghost text-sm py-2 justify-center hover:border-brand-400/40 hover:text-brand-300"
        >
          Use This Template
        </button>
      </div>
    </div>
  )
}

// ── Lightweight resume mockup SVG ──────────────────────────────────────────
function ResumeMockup({ accent }) {
  // Inline styles used here because this renders on a white background
  const line  = { background: '#e5e5e5', borderRadius: '2px', height: '5px', marginBottom: '4px' }
  const lineS = { ...line, width: '55%' }
  const lineM = { ...line, width: '80%' }
  const lineF = { ...line, width: '95%' }
  const divider = { borderTop: `1px solid ${accent}`, marginBottom: '5px', marginTop: '7px' }

  return (
    <div style={{ fontFamily: 'Georgia, serif', transform: 'scale(0.85)', transformOrigin: 'top left', width: '118%' }}>
      {/* Name */}
      <div style={{ height: '10px', background: '#1a1a1a', borderRadius: '2px', width: '45%', margin: '0 auto 4px' }} />
      {/* Contact */}
      <div style={{ height: '5px', background: '#ccc', borderRadius: '2px', width: '70%', margin: '0 auto 8px' }} />

      {/* Section */}
      <div style={{ color: accent, fontSize: '8px', fontWeight: '700', marginBottom: '2px' }}>Education</div>
      <div style={divider} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
        <div style={{ width: '50%', height: '5px', background: '#333', borderRadius: '2px' }} />
        <div style={{ width: '20%', height: '5px', background: '#ccc', borderRadius: '2px' }} />
      </div>
      <div style={lineS} />

      <div style={{ color: accent, fontSize: '8px', fontWeight: '700', marginBottom: '2px', marginTop: '7px' }}>Skills</div>
      <div style={divider} />
      <div style={lineM} />
      <div style={lineF} />

      <div style={{ color: accent, fontSize: '8px', fontWeight: '700', marginBottom: '2px', marginTop: '7px' }}>Projects</div>
      <div style={divider} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
        <div style={{ width: '40%', height: '5px', background: accent, borderRadius: '2px', opacity: 0.6 }} />
        <div style={{ width: '18%', height: '5px', background: '#ccc', borderRadius: '2px' }} />
      </div>
      <div style={lineF} />
      <div style={lineM} />
    </div>
  )
}