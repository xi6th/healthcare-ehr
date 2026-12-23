'use client'

import React, { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'

import { Button } from './Button'
import { Field, Input, Select, Textarea } from './Field'
import { Badge } from './parts'
import { FormGrid } from './FormSection'

export type EntryField = {
  key: string
  label: string
  type?: 'text' | 'textarea' | 'select' | 'date' | 'time' | 'datetime-local' | 'number'
  /** For selects: plain values, or value/label pairs. */
  options?: (string | { value: string; label: string })[]
  required?: boolean
  full?: boolean
  placeholder?: string
  hint?: string
  min?: number
  max?: number
  step?: number
  initial?: string
  /** Show the field only when this returns true. */
  when?: (draft: Record<string, string>) => boolean
}

export type EntrySummary = {
  title: string
  meta?: (string | undefined | false)[]
  note?: string
  badge?: { label: string; tone: 'green' | 'amber' | 'rose' | 'sky' | 'neutral' }
}

const valueOf = (o: string | { value: string; label: string }) => (typeof o === 'string' ? o : o.value)

/** One set of fields, driven by a schema. Values are kept as strings. */
export function EntryFields({
  fields,
  draft,
  onChange,
  errors = {},
}: {
  fields: EntryField[]
  draft: Record<string, string>
  onChange: (key: string, value: string) => void
  errors?: Record<string, string>
}) {
  return (
    <FormGrid columns={2}>
      {fields
        .filter((f) => !f.when || f.when(draft))
        .map((f) => {
          const common = {
            'aria-label': f.label,
            value: draft[f.key] ?? '',
            onChange: (e: { target: { value: string } }) => onChange(f.key, e.target.value),
          }
          return (
            <Field key={f.key} label={f.label} required={f.required} hint={f.hint} error={errors[f.key]} span={f.full ? 'full' : 1}>
              {f.type === 'select' ? (
                <Select {...common} invalid={!!errors[f.key]}>
                  <option value="">Select…</option>
                  {f.options?.map((o) => (
                    <option key={valueOf(o)} value={valueOf(o)}>
                      {typeof o === 'string' ? o : o.label}
                    </option>
                  ))}
                </Select>
              ) : f.type === 'textarea' ? (
                <Textarea {...common} placeholder={f.placeholder} invalid={!!errors[f.key]} />
              ) : (
                <Input {...common} type={f.type ?? 'text'} placeholder={f.placeholder} min={f.min} max={f.max} step={f.step} invalid={!!errors[f.key]} />
              )}
            </Field>
          )
        })}
    </FormGrid>
  )
}

export function checkEntry(fields: EntryField[], draft: Record<string, string>) {
  const errors: Record<string, string> = {}
  for (const f of fields) {
    if (f.when && !f.when(draft)) continue
    const v = (draft[f.key] ?? '').trim()
    if (f.required && !v) errors[f.key] = `${f.label} is required`
    else if (v && f.type === 'number' && ((f.min !== undefined && +v < f.min) || (f.max !== undefined && +v > f.max)))
      errors[f.key] = `Enter a value from ${f.min} to ${f.max}`
  }
  return errors
}

/** A list of records with an inline form to add, edit and remove them. */
export function EntryList<T extends { id: string }>({
  items,
  fields,
  summary,
  noun,
  empty,
  onAdd,
  onUpdate,
  onRemove,
  note,
}: {
  items: T[]
  fields: EntryField[]
  summary: (item: T) => EntrySummary
  noun: string
  empty: string
  onAdd: (item: T) => void
  onUpdate?: (item: T) => void
  onRemove?: (id: string) => void
  /** Explains when entries are kept, under the form. */
  note?: string
}) {
  // null: closed. '' : adding. Otherwise the id being edited.
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const open = (item?: T) => {
    const source = (item ?? {}) as Record<string, unknown>
    setDraft(Object.fromEntries(fields.map((f) => [f.key, String(source[f.key] ?? (item ? '' : f.initial ?? ''))])))
    setErrors({})
    setEditing(item ? item.id : '')
  }
  const commit = () => {
    const found = checkEntry(fields, draft)
    setErrors(found)
    if (Object.keys(found).length) return
    const old = items.find((i) => i.id === editing)
    const next = { ...old, ...draft, id: old?.id ?? `${Date.now()}` } as unknown as T
    if (old) onUpdate?.(next)
    else onAdd(next)
    setEditing(null)
  }

  return (
    <div className="space-y-4">
      {items.length === 0 && editing === null && <p className="py-6 text-center text-[13.5px] text-fg-muted">{empty}</p>}

      {items.length > 0 && (
        <ul className="divide-y divide-line rounded-xl border border-line">
          {items.map((item) => {
            const s = summary(item)
            return (
              <li key={item.id} className="flex items-start justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-semibold">{s.title}</span>
                    {s.badge && <Badge tone={s.badge.tone}>{s.badge.label}</Badge>}
                  </div>
                  {!!s.meta?.filter(Boolean).length && <p className="mt-0.5 text-[12.5px] text-fg-muted">{s.meta.filter(Boolean).join(' · ')}</p>}
                  {s.note && <p className="mt-1 whitespace-pre-line text-[13px] text-fg-muted">{s.note}</p>}
                </div>
                <div className="flex shrink-0 gap-1">
                  {onUpdate && <Button variant="ghost" size="sm" aria-label={`Edit ${s.title}`} icon={<Pencil size={14} />} onClick={() => open(item)} />}
                  {onRemove && <Button variant="ghost" size="sm" aria-label={`Remove ${s.title}`} icon={<Trash2 size={14} />} onClick={() => onRemove(item.id)} />}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {editing === null ? (
        <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={() => open()}>
          Add {noun}
        </Button>
      ) : (
        <div className="rounded-xl border border-line-2 bg-surface-2/40 p-5">
          <h4 className="mb-4 text-[14px] font-bold">{editing ? `Edit ${noun}` : `New ${noun}`}</h4>
          <EntryFields
            fields={fields}
            draft={draft}
            errors={errors}
            onChange={(k, v) => setDraft((d) => ({ ...d, [k]: v }))}
          />
          <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
            {note && <p className="mr-auto text-[12.5px] text-fg-subtle">{note}</p>}
            <Button variant="secondary" size="sm" onClick={() => setEditing(null)}>Cancel</Button>
            <Button size="sm" onClick={commit}>{editing ? 'Update' : 'Add'} {noun}</Button>
          </div>
        </div>
      )}
    </div>
  )
}
