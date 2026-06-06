/**
 * Badge
 * ─────
 * Small status/label pill used throughout the UI.
 *
 * Props:
 *   variant  — 'default' | 'success' | 'warning' | 'danger' | 'brand' | 'info'
 *   size     — 'sm' | 'md'
 *   dot      — boolean  show animated dot
 *   children — ReactNode
 */

const VARIANTS = {
  default: 'bg-white/5 text-white/50 border-white/10',
  brand:   'bg-brand-400/15 text-brand-300 border-brand-400/20',
  success: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  warning: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
  danger:  'bg-red-400/10 text-red-400 border-red-400/20',
  info:    'bg-sky-400/10 text-sky-400 border-sky-400/20',
}

const SIZES = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-1',
}

const DOT_COLORS = {
  default: 'bg-white/40',
  brand:   'bg-brand-300',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  danger:  'bg-red-400',
  info:    'bg-sky-400',
}

export default function Badge({
  variant  = 'default',
  size     = 'sm',
  dot      = false,
  children,
}) {
  return (
    <span className={`
      inline-flex items-center gap-1.5 font-medium rounded-full border
      ${VARIANTS[variant] ?? VARIANTS.default}
      ${SIZES[size]       ?? SIZES.sm}
    `}>
      {dot && (
        <span className={`
          w-1.5 h-1.5 rounded-full shrink-0 animate-pulse-dot
          ${DOT_COLORS[variant] ?? DOT_COLORS.default}
        `} />
      )}
      {children}
    </span>
  )
}