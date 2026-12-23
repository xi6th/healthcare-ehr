'use client'

import React, { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'

type Tone = 'success' | 'info' | 'error'
type Toast = { id: number; message: string; tone: Tone; action?: { label: string; onClick: () => void } }
type Push = (message: string, opts?: { tone?: Tone; action?: Toast['action']; duration?: number }) => void

const ToastContext = createContext<Push | null>(null)

/** Stacked toasts in the bottom-right corner. New ones push older ones back; each dismisses itself. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const next = useRef(1)

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const push = useCallback<Push>(
    (message, opts) => {
      const id = next.current++
      setToasts((t) => [...t.slice(-3), { id, message, tone: opts?.tone ?? 'success', action: opts?.action }])
      setTimeout(() => dismiss(id), opts?.duration ?? 4500)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100%-40px)] max-w-[380px] flex-col items-end">
        <AnimatePresence initial={false}>
          {toasts.map((t, i) => {
            const depth = toasts.length - 1 - i
            const Icon = t.tone === 'error' ? XCircle : t.tone === 'info' ? Info : CheckCircle2
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: depth > 2 ? 0 : 1 - depth * 0.12, y: 0, scale: 1 - depth * 0.03 }}
                exit={{ opacity: 0, x: 24, transition: { duration: 0.18 } }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="pointer-events-auto mt-2 flex w-full items-center gap-3 rounded-2xl border border-line-2 bg-surface px-4 py-3 text-fg shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]"
              >
                <Icon size={17} className={t.tone === 'error' ? 'text-rose' : t.tone === 'info' ? 'text-sky' : 'text-forest-3'} />
                <span className="min-w-0 flex-1 text-[13.5px] font-medium">{t.message}</span>
                {t.action && (
                  <button
                    onClick={() => {
                      t.action!.onClick()
                      dismiss(t.id)
                    }}
                    className="shrink-0 rounded-lg bg-surface-2 px-3 py-1 text-[12.5px] font-bold text-fg transition-colors duration-150 ease-out hover:bg-surface-3"
                  >
                    {t.action.label}
                  </button>
                )}
                <button aria-label="Dismiss" onClick={() => dismiss(t.id)} className="shrink-0 text-fg-subtle hover:text-fg">
                  <X size={15} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

/** Push a toast. Outside a provider it does nothing, so screens still work on their own. */
export function useToast(): Push {
  return useContext(ToastContext) ?? (() => undefined)
}
