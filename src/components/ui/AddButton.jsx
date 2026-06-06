/**
 * AddButton
 * ─────────
 * Dashed "add" button used at the bottom of every section list.
 *
 * Props:
 *   label    — string
 *   onClick  — function
 */
export default function AddButton({ label = 'Add Entry', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        w-full mt-2 py-2 px-3
        border border-dashed border-white/[0.12] rounded-lg
        text-xs text-white/35 hover:text-brand-300
        hover:border-brand-400/40 hover:bg-brand-400/[0.04]
        transition-all duration-200
        flex items-center justify-center gap-1.5
      "
    >
      <span className="text-base leading-none">+</span>
      {label}
    </button>
  )
}