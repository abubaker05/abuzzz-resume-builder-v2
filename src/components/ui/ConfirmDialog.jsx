/**
 * ConfirmDialog.jsx
 * ─────────────────
 * Modal confirmation dialog for destructive actions.
 *
 * Usage:
 *   <ConfirmDialog
 *     open={isOpen}
 *     title="Remove Project?"
 *     message="This action cannot be undone."
 *     confirmLabel="Remove"
 *     variant="danger"
 *     onConfirm={handleDelete}
 *     onCancel={() => setIsOpen(false)}
 *   />
 *
 * Props:
 *   open         — boolean
 *   title        — string
 *   message      — string
 *   confirmLabel — string  (default "Confirm")
 *   cancelLabel  — string  (default "Cancel")
 *   variant      — 'danger' | 'warning' | 'default'
 *   onConfirm    — function
 *   onCancel     — function
 */

const VARIANT_STYLES = {
  danger:  'bg-red-500 hover:bg-red-600 text-white',
  warning: 'bg-amber-500 hover:bg-amber-600 text-white',
  default: 'bg-brand-400 hover:bg-brand-500 text-white',
}

export default function ConfirmDialog({
  open,
  title        = 'Are you sure?',
  message      = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel  = 'Cancel',
  variant      = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      onClick={onCancel}
    >
      {/* Dimmed overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Dialog card */}
      <div
        className="relative card p-6 w-full max-w-sm animate-slide-up shadow-2xl shadow-black/60"
        onClick={e => e.stopPropagation()}
      >
        {/* Icon */}
        <div className={`
          w-10 h-10 rounded-full flex items-center justify-center mb-4 text-lg
          ${variant === 'danger'  ? 'bg-red-400/10 text-red-400'    : ''}
          ${variant === 'warning' ? 'bg-amber-400/10 text-amber-400' : ''}
          ${variant === 'default' ? 'bg-brand-400/10 text-brand-300' : ''}
        `}>
          {variant === 'danger'  && '⚠'}
          {variant === 'warning' && '⚠'}
          {variant === 'default' && 'ℹ'}
        </div>

        <h2 className="text-base font-semibold text-white mb-2">{title}</h2>
        <p className="text-sm text-white/45 leading-relaxed mb-6">{message}</p>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="btn-ghost px-4 py-2 text-sm"
          >
            {cancelLabel}
          </button>
          <button
            onClick={() => { onConfirm?.(); onCancel?.() }}
            className={`
              px-4 py-2 text-sm font-medium rounded-lg transition-colors
              ${VARIANT_STYLES[variant] ?? VARIANT_STYLES.default}
            `}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}