/**
 * ItemCard
 * ────────
 * Collapsible card wrapping each entry inside an accordion section
 * (one education entry, one project entry, etc.).
 *
 * Props:
 *   title       — string   shown in the collapsed header
 *   onRemove    — function called when × is clicked
 *   defaultOpen — boolean  (default true)
 *   children    — ReactNode form fields inside
 */
import { useState } from 'react'

export default function ItemCard({
  title       = 'New Entry',
  onRemove,
  defaultOpen = true,
  children,
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="card-inner mb-2 last:mb-0 group/card">

      {/* ── Card header ── */}
      <div className="flex items-center gap-2 mb-1">

        {/* Drag handle (visual only — dnd-kit wired in Module 5) */}
        <span className="text-white/15 cursor-grab text-xs select-none shrink-0 hover:text-white/30 transition-colors">
          ⠿
        </span>

        {/* Toggle */}
        <button
          type="button"
          onClick={() => setOpen(p => !p)}
          className="flex-1 text-left text-[12px] font-medium text-white/65
                     hover:text-white/85 transition-colors truncate"
        >
          {title || 'New Entry'}
        </button>

        {/* Chevron */}
        <svg
          className={`w-3 h-3 text-white/25 transition-transform duration-200 shrink-0
                      ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>

        {/* Remove button */}
        <button
          type="button"
          onClick={onRemove}
          className="btn-danger-ghost shrink-0 opacity-0 group-hover/card:opacity-100 transition-opacity"
          title="Remove"
        >
          ✕
        </button>
      </div>

      {/* ── Card body ── */}
      {open && (
        <div className="pt-2 border-t border-white/[0.05] animate-fade-in">
          {children}
        </div>
      )}
    </div>
  )
}