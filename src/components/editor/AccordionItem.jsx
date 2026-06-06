import { useState } from 'react'

/**
 * AccordionItem
 * ─────────────
 * Generic collapsible section for the resume editor left panel.
 *
 * Props:
 *   icon        — string | ReactNode  section icon (emoji or SVG)
 *   title       — string              section label
 *   defaultOpen — boolean             start expanded? (default false)
 *   badge       — string | number     optional count badge
 *   children    — ReactNode           section content
 */
export default function AccordionItem({
  icon,
  title,
  defaultOpen = false,
  badge,
  children,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={`
      rounded-xl border transition-colors duration-200
      ${isOpen
        ? 'border-white/[0.09] bg-surface-850'
        : 'border-white/[0.05] bg-surface-850/50 hover:border-white/[0.08]'
      }
    `}>

      {/* ── Header ── */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full flex items-center gap-2.5 px-3.5 py-3 text-left group"
        aria-expanded={isOpen}
      >
        {/* Icon */}
        <span className="text-base leading-none w-5 flex items-center justify-center shrink-0">
          {icon}
        </span>

        {/* Title */}
        <span className="flex-1 text-sm font-medium text-white/75 group-hover:text-white/90 transition-colors">
          {title}
        </span>

        {/* Optional badge */}
        {badge !== undefined && badge !== null && (
          <span className="
            text-[10px] font-medium px-1.5 py-0.5 rounded-full
            bg-brand-400/15 text-brand-300 border border-brand-400/20
          ">
            {badge}
          </span>
        )}

        {/* Chevron */}
        <ChevronIcon isOpen={isOpen} />
      </button>

      {/* ── Body ── */}
      {isOpen && (
        <div className="px-3.5 pb-3.5 animate-fade-in">
          {/* Thin divider */}
          <div className="border-t border-white/[0.06] mb-3" />
          {children}
        </div>
      )}
    </div>
  )
}

function ChevronIcon({ isOpen }) {
  return (
    <svg
      className={`w-3.5 h-3.5 text-white/25 transition-transform duration-200 shrink-0
                  ${isOpen ? 'rotate-180' : 'rotate-0'}`}
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}