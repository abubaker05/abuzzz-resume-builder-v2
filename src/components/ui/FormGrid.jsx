/**
 * FormGrid
 * ────────
 * Two-column responsive grid wrapper for form fields.
 *
 * Props:
 *   cols      — 2 | 3   (default 2)
 *   children  — ReactNode
 */
export default function FormGrid({ cols = 2, children }) {
  const colClass = cols === 3
    ? 'grid-cols-3'
    : 'grid-cols-2'

  return (
    <div className={`grid ${colClass} gap-2.5`}>
      {children}
    </div>
  )
}