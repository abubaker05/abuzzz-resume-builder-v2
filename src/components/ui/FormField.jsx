/**
 * FormField
 * ─────────
 * Reusable labelled input / textarea wrapper.
 *
 * Props:
 *   label       — string
 *   value       — string
 *   onChange    — function(value: string)
 *   placeholder — string
 *   type        — 'text' | 'email' | 'tel' | 'url' | 'textarea'
 *   rows        — number  (textarea only, default 3)
 *   className   — string  extra classes on wrapper
 */
export default function FormField({
  label,
  value       = '',
  onChange,
  placeholder = '',
  type        = 'text',
  rows        = 3,
  className   = '',
}) {
  const sharedClass = 'input-base'

  return (
    <div className={`mb-2.5 ${className}`}>
      {label && <label className="label-base">{label}</label>}

      {type === 'textarea' ? (
        <textarea
          className={`${sharedClass} resize-none leading-relaxed`}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          rows={rows}
        />
      ) : (
        <input
          className={sharedClass}
          type={type}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
        />
      )}
    </div>
  )
}