/**
 * Toast.jsx
 * ─────────
 * Lightweight notification system.
 *
 * Exports:
 *   ToastContainer  — place once at the root (inside App.jsx)
 *   useToast        — hook returning { showToast }
 *   ToastContext     — context (consumed by useToast internally)
 *
 * Usage:
 *   const { showToast } = useToast()
 *   showToast('Saved!', 'success')          // variants: success | error | warning | info
 */

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react'

// ── Context ────────────────────────────────────────────────────────────────
export const ToastContext = createContext(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

// ── Variants ───────────────────────────────────────────────────────────────
const VARIANT_STYLES = {
  success: {
    bar:  'bg-emerald-400',
    icon: '✓',
    ring: 'border-emerald-400/25',
    text: 'text-emerald-300',
  },
  error: {
    bar:  'bg-red-400',
    icon: '✕',
    ring: 'border-red-400/25',
    text: 'text-red-300',
  },
  warning: {
    bar:  'bg-amber-400',
    icon: '⚠',
    ring: 'border-amber-400/25',
    text: 'text-amber-300',
  },
  info: {
    bar:  'bg-brand-400',
    icon: 'ℹ',
    ring: 'border-brand-400/25',
    text: 'text-brand-300',
  },
}

// ── Provider ───────────────────────────────────────────────────────────────
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counterRef = useRef(0)

  const showToast = useCallback((message, variant = 'success', duration = 3000) => {
    const id = ++counterRef.current
    setToasts(prev => [...prev, { id, message, variant, leaving: false }])

    // Begin leave animation before removal
    setTimeout(() => {
      setToasts(prev =>
        prev.map(t => t.id === id ? { ...t, leaving: true } : t)
      )
    }, duration - 350)

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, duration)
  }, [])

  const dismiss = useCallback((id) => {
    setToasts(prev =>
      prev.map(t => t.id === id ? { ...t, leaving: true } : t)
    )
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 350)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

// ── Container ──────────────────────────────────────────────────────────────
function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map(toast => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  )
}

// ── Single toast ───────────────────────────────────────────────────────────
function ToastItem({ toast, onDismiss }) {
  const styles = VARIANT_STYLES[toast.variant] ?? VARIANT_STYLES.info

  return (
    <div
      className={`
        pointer-events-auto
        flex items-center gap-3
        bg-surface-850 border ${styles.ring}
        rounded-xl px-4 py-3 min-w-[260px] max-w-[360px]
        shadow-xl shadow-black/40
        transition-all duration-350
        ${toast.leaving
          ? 'opacity-0 translate-x-4'
          : 'opacity-100 translate-x-0 animate-slide-up'
        }
      `}
    >
      {/* Coloured bar */}
      <span className={`text-xs font-bold ${styles.text} shrink-0`}>
        {styles.icon}
      </span>

      {/* Message */}
      <p className="text-sm text-white/80 flex-1 leading-snug">
        {toast.message}
      </p>

      {/* Dismiss */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-white/20 hover:text-white/60 transition-colors text-xs shrink-0 ml-1"
      >
        ✕
      </button>

      {/* Left accent bar */}
      <span className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full ${styles.bar}`} />
    </div>
  )
}