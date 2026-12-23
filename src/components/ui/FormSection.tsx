'use client'

import React from 'react'

/** A titled block of a form: title and description on top, fields in a column grid beneath. */
export function FormSection({
  title,
  description,
  children,
  columns = 2,
}: {
  title: string
  description?: string
  children: React.ReactNode
  columns?: 1 | 2 | 3
}) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0">
      <div className="mb-5">
        <h3 className="text-[16px] font-bold tracking-[-0.01em]">{title}</h3>
        {description && <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{description}</p>}
      </div>
      <FormGrid columns={columns}>{children}</FormGrid>
    </section>
  )
}

export function FormGrid({ columns = 2, children }: { columns?: 1 | 2 | 3; children: React.ReactNode }) {
  const cols = columns === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : columns === 2 ? 'sm:grid-cols-2' : ''
  return <div className={`grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 ${cols}`}>{children}</div>
}

/** Centred note for a tab or list that has nothing to show yet. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <p className="py-12 text-center text-[13.5px] text-fg-muted">{children}</p>
}
