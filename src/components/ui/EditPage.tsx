'use client'

import React, { createContext, useContext, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Loader2 } from 'lucide-react'

import { Tabs } from './parts'
import { Button } from './Button'
import { useToast } from './toast'

const EditContext = createContext<{ markDirty: () => void } | null>(null)

/** Fields that are not native inputs (chips, toggles, line items) call this to light up Save. */
export function useMarkDirty() {
  return useContext(EditContext)?.markDirty ?? (() => undefined)
}

/**
 * The frame every edit page shares: back link, title row with Cancel and Save, optional stats,
 * tabs, a card holding the active tab, and a save bar that rises whenever there are unsaved changes.
 */
export function EditPage<T extends string>({
  backLabel,
  backHref,
  leading,
  title,
  badge,
  subtitle,
  actions,
  stats,
  tabs,
  tab,
  onTab,
  isNew = false,
  noun = 'record',
  dirty: dirtyProp,
  onSave,
  onDiscard,
  redirectTo,
  redirectDelay = 0,
  createLabel,
  submitOnEnter = false,
  children,
}: {
  backLabel: string
  /** The list this record belongs to; the back link and Cancel return here. */
  backHref: string
  leading?: React.ReactNode
  title: string
  badge?: React.ReactNode
  subtitle?: React.ReactNode
  actions?: React.ReactNode
  stats?: { label: string; value: React.ReactNode; tone?: string }[]
  tabs: { id: T; label: string; count?: number }[]
  tab: T
  onTab: (t: T) => void
  isNew?: boolean
  noun?: string
  /** Pass when the page keeps its own draft, so Save lights up from real changes rather than input events. */
  dirty?: boolean
  /** Persist the draft. Return false to keep the page dirty (for example when a required field is empty). */
  onSave?: () => boolean | void
  /** Put the draft back to the saved record. */
  onDiscard?: () => void
  /** Leave for this route after a successful save. Cancel then always leaves too, without saving. */
  redirectTo?: string
  /** Milliseconds to stay on the page after saving, before redirecting. */
  redirectDelay?: number
  /** Overrides "Create {noun}" on new records. */
  createLabel?: string
  /** Wrap the tab in a form so that Enter in a text field saves. */
  submitOnEnter?: boolean
  children: React.ReactNode
}) {
  const toast = useToast()
  const router = useRouter()
  const [dirtyState, setDirty] = useState(false)
  const dirty = dirtyProp ?? dirtyState
  const [saving, setSaving] = useState(false)
  // A ref, so a second click in the same frame cannot save twice.
  const busy = useRef(false)
  const markDirty = () => setDirty(true)

  const save = () => {
    if (busy.current || onSave?.() === false) return
    busy.current = true
    setSaving(true)
    if (redirectTo) {
      // Stays locked: the page unmounts when the route changes.
      const leave = () => {
        toast(isNew ? `${cap(noun)} created` : 'Changes saved')
        router.push(redirectTo)
      }
      if (redirectDelay) setTimeout(leave, redirectDelay)
      else leave()
      return
    }
    setTimeout(() => {
      busy.current = false
      setSaving(false)
      setDirty(false)
      toast(isNew ? `${cap(noun)} created` : 'Changes saved')
    }, 650)
  }
  const discard = () => {
    onDiscard?.()
    setDirty(false)
    toast('Changes discarded', { tone: 'info' })
  }
  const saveLabel = isNew ? (createLabel ?? `Create ${noun}`) : 'Save changes'

  return (
    <EditContext.Provider value={{ markDirty }}>
      <div>
        <div className="flex items-center gap-2.5">
          <Link
            href={backHref}
            aria-label={`Back to ${backLabel}`}
            title={backLabel}
            className="group inline-flex h-7 w-10 items-center justify-center rounded-md border border-line-2 bg-surface text-fg-muted transition-[border-color,color,transform] duration-150 ease-out hover:border-fg-subtle hover:text-fg active:scale-95"
          >
            <ArrowLeft size={14} strokeWidth={1.9} aria-hidden className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-x-1" />
          </Link>
          <span aria-hidden className="text-[14px] font-semibold text-fg-muted">{backLabel}</span>
        </div>

        <div className="mb-5 mt-4 flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {leading}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[24px] font-semibold tracking-[-0.025em]">{title}</h1>
                {badge}
              </div>
              {subtitle && <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-fg-muted">{subtitle}</div>}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {actions}
            <Button variant="secondary" disabled={saving} onClick={dirty && !redirectTo ? discard : () => router.push(backHref)}>
              Cancel
            </Button>
            <Button onClick={save} disabled={saving} icon={saving ? <Loader2 size={15} className="animate-spin" /> : !dirty ? <Check size={15} /> : undefined}>
              {saving ? 'Saving…' : dirty || isNew ? saveLabel : 'Saved'}
            </Button>
          </div>
        </div>

        {stats && (
          <div className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface px-5 py-4">
                <div className="text-[12px] font-medium text-fg-subtle">{s.label}</div>
                <div className={`mt-1 text-[20px] font-bold tracking-[-0.02em] ${s.tone ?? ''}`}>{s.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pb-24" onChange={markDirty}>
        <div className="rounded-2xl border border-line bg-surface">
          <Tabs<T> value={tab} onChange={onTab} tabs={tabs} className="border-b border-line px-3 sm:px-5" />
          <div className="p-6 sm:p-8">
            {submitOnEnter ? (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  save()
                }}
              >
                {children}
                <button type="submit" tabIndex={-1} aria-hidden className="sr-only" />
              </form>
            ) : (
              children
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {dirty && !(redirectTo && saving) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-40px)] max-w-[560px] -translate-x-1/2 items-center justify-between gap-3 rounded-full bg-forest py-2 pl-5 pr-2 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] lg:left-[calc(50%+106px)]"
          >
            <span className="flex items-center gap-2 text-[13.5px] font-semibold">
              <span className="h-2 w-2 rounded-full bg-lime" />
              Unsaved changes
            </span>
            <div className="flex gap-1.5">
              <button onClick={discard} className="rounded-lg px-4 py-2 text-[13px] font-semibold text-white/75 hover:text-white">
                Discard
              </button>
              <Button variant="lime" size="sm" className="!h-9 !px-4" onClick={save} disabled={saving}>
                {saving ? 'Saving…' : saveLabel}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </EditContext.Provider>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
