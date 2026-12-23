'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { DatePicker } from './DatePicker'
import { Dropdown, type DropdownOption } from './Dropdown'

/** Label, control, and hint or error beneath it. Spans columns in a FormGrid with `span`. */
export function Field({
  label,
  hint,
  error,
  required,
  optional,
  span = 1,
  children,
  htmlFor,
}: {
  label: string
  hint?: string
  error?: string
  required?: boolean
  optional?: boolean
  span?: 1 | 2 | 3 | 'full'
  children: React.ReactNode
  htmlFor?: string
}) {
  const spanClass =
    span === 'full' ? 'sm:col-span-full' : span === 3 ? 'sm:col-span-3' : span === 2 ? 'sm:col-span-2' : ''
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${spanClass}`}>
      <label htmlFor={htmlFor} className="flex items-center gap-1 text-[13px] font-semibold text-fg">
        {label}
        {required && <span className="text-forest-3">*</span>}
        {optional && <span className="font-normal text-fg-subtle">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-[12.5px] font-medium text-rose">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12.5px] text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  )
}

const control =
  'w-full min-w-0 rounded-xl border bg-surface px-3.5 text-[14px] text-fg placeholder:text-fg-subtle outline-none transition-[border-color,box-shadow] duration-150 ease-out focus:border-forest-3 focus:ring-4 focus:ring-forest-3/10 disabled:bg-surface-2 disabled:text-fg-subtle'

export function Input({
  invalid,
  prefix,
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; prefix?: React.ReactNode }) {
  if (props.type === 'date') {
    return (
      <DatePicker
        id={props.id}
        name={props.name}
        disabled={props.disabled}
        aria-label={props['aria-label']}
        value={props.value as string | undefined}
        defaultValue={props.defaultValue as string | undefined}
        onChange={props.onChange ? (e) => props.onChange?.(e as React.ChangeEvent<HTMLInputElement>) : undefined}
        className={`${control} h-11 ${invalid ? 'border-[#e5484d]' : 'border-line-2'} ${className}`}
      />
    )
  }
  if (prefix) {
    return (
      <div
        className={`flex h-11 items-center overflow-hidden rounded-xl border bg-surface transition-[border-color,box-shadow] duration-150 ease-out focus-within:border-forest-3 focus-within:ring-4 focus-within:ring-forest-3/10 ${
          invalid ? 'border-[#e5484d]' : 'border-line-2'
        }`}
      >
        <span className="flex h-full shrink-0 items-center border-r border-line bg-surface-2 px-3 text-[13px] text-fg-muted">
          {prefix}
        </span>
        <input {...props} className={`h-full w-full min-w-0 bg-transparent px-3.5 text-[14px] outline-none placeholder:text-fg-subtle ${className}`} />
      </div>
    )
  }
  return (
    <input
      {...props}
      className={`${control} h-11 ${invalid ? 'border-[#e5484d]' : 'border-line-2'} ${className}`}
    />
  )
}

const textOf = (n: React.ReactNode): string =>
  React.Children.toArray(n)
    .map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : ''))
    .join('')

/** Reads <option> children, so callers keep writing plain options. */
function optionsOf(children: React.ReactNode): DropdownOption[] {
  const out: DropdownOption[] = []
  React.Children.forEach(children, (c) => {
    if (!React.isValidElement(c)) return
    const p = c.props as { value?: string | number; children?: React.ReactNode }
    if (c.type === React.Fragment) out.push(...optionsOf(p.children))
    else if (c.type === 'option') {
      const label = textOf(p.children)
      out.push({ value: p.value !== undefined ? String(p.value) : label, label })
    }
  })
  return out
}

type SelectProps = {
  value?: string
  defaultValue?: string
  onChange?: (e: { target: { value: string } }) => void
  invalid?: boolean
  /** `sm` is a compact inline control for tight rows. */
  size?: 'md' | 'sm'
  className?: string
  children: React.ReactNode
  id?: string
  name?: string
  disabled?: boolean
  'aria-label'?: string
}

export function Select({ value, defaultValue, onChange, invalid, size = 'md', className = '', children, id, name, disabled, 'aria-label': ariaLabel }: SelectProps) {
  const options = optionsOf(children)
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value ?? '')
  const current = value ?? inner
  const small = size === 'sm'
  return (
    <Dropdown
      options={options}
      value={current}
      id={id}
      name={name}
      disabled={disabled}
      label={ariaLabel ?? 'Choose an option'}
      onChange={(v) => {
        setInner(v)
        onChange?.({ target: { value: v } })
      }}
      triggerClassName={
        small
          ? `flex h-7 items-center gap-1.5 rounded-md border border-line-2 bg-surface pl-2 pr-1.5 text-[12.5px] transition-colors duration-150 hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-forest-3/40 ${className}`
          : `${control} flex h-11 items-center justify-between gap-2 text-left ${invalid ? 'border-[#e5484d]' : 'border-line-2'} ${className}`
      }
      trigger={({ open, current: cur }) => (
        <>
          <span className={`truncate ${cur && cur.value === '' ? 'text-fg-subtle' : ''}`}>{cur?.label || '\u00a0'}</span>
          <ChevronDown size={small ? 13 : 16} aria-hidden className={`shrink-0 text-fg-subtle transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
        </>
      )}
    />
  )
}

export function Textarea({
  invalid,
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      {...props}
      className={`${control} min-h-[110px] resize-y py-3 leading-relaxed ${invalid ? 'border-[#e5484d]' : 'border-line-2'} ${className}`}
    />
  )
}

/** Chip-style multi or single choice. */
export function ChoiceChips({
  options,
  value,
  onChange,
  multiple = false,
}: {
  options: string[]
  value: string[]
  onChange: (next: string[]) => void
  multiple?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o)
        return (
          <button
            type="button"
            key={o}
            aria-pressed={on}
            onClick={() => onChange(multiple ? (on ? value.filter((v) => v !== o) : [...value, o]) : [o])}
            className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 ease-out ${
              on ? 'border-forest bg-forest text-white' : 'border-line-2 bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-150 ease-out ${checked ? 'bg-forest-3' : 'bg-line-2'}`}
    >
      <span
        className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-150 ease-out ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
