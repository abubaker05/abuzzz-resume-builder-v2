/**
 * useConfirm.js
 * ─────────────
 * Reusable hook that manages ConfirmDialog open/close state
 * and returns a promise-like trigger pattern.
 *
 * Usage:
 *   const { confirmProps, confirm } = useConfirm()
 *
 *   // In JSX:
 *   <ConfirmDialog {...confirmProps} />
 *
 *   // To trigger:
 *   const ok = await confirm({
 *     title:        'Delete project?',
 *     message:      'This cannot be undone.',
 *     confirmLabel: 'Delete',
 *     variant:      'danger',
 *   })
 *   if (ok) doDelete()
 */

import { useCallback, useRef, useState } from 'react'

export function useConfirm() {
  const [state, setState] = useState({
    open:         false,
    title:        'Are you sure?',
    message:      'This action cannot be undone.',
    confirmLabel: 'Confirm',
    cancelLabel:  'Cancel',
    variant:      'danger',
  })

  // Holds the resolve function of the current pending promise
  const resolveRef = useRef(null)

  /**
   * confirm(options) → Promise<boolean>
   * Opens the dialog and resolves true (confirm) or false (cancel).
   */
  const confirm = useCallback((options = {}) => {
    return new Promise((resolve) => {
      resolveRef.current = resolve
      setState(prev => ({
        ...prev,
        open: true,
        title:        options.title        ?? prev.title,
        message:      options.message      ?? prev.message,
        confirmLabel: options.confirmLabel ?? prev.confirmLabel,
        cancelLabel:  options.cancelLabel  ?? prev.cancelLabel,
        variant:      options.variant      ?? prev.variant,
      }))
    })
  }, [])

  const handleConfirm = useCallback(() => {
    resolveRef.current?.(true)
    resolveRef.current = null
    setState(prev => ({ ...prev, open: false }))
  }, [])

  const handleCancel = useCallback(() => {
    resolveRef.current?.(false)
    resolveRef.current = null
    setState(prev => ({ ...prev, open: false }))
  }, [])

  // Spread these directly onto <ConfirmDialog {...confirmProps} />
  const confirmProps = {
    open:         state.open,
    title:        state.title,
    message:      state.message,
    confirmLabel: state.confirmLabel,
    cancelLabel:  state.cancelLabel,
    variant:      state.variant,
    onConfirm:    handleConfirm,
    onCancel:     handleCancel,
  }

  return { confirmProps, confirm }
}