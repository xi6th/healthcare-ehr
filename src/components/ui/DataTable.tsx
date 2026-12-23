'use client'

import React, { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUp } from 'lucide-react'

import { Button } from './Button'

const PAGE_SIZES = [10, 20, 50, 100]


export type Column<T> = {
  id: string
  header: string
  cell: (row: T) => React.ReactNode
  sortValue?: (row: T) => string | number
  align?: 'left' | 'right'
  width?: string
  hideBelow?: 'md' | 'lg' | 'xl'
}

export type SortState = { id: string; dir: 'asc' | 'desc' } | null

/** The order the table shows rows in, so a screen can export them the same way. */
export function sortRows<T>(rows: T[], columns: Column<T>[], sort: SortState): T[] {
  const col = sort && columns.find((c) => c.id === sort.id)
  if (!col?.sortValue) return rows
  return [...rows].sort((a, b) => {
    const av = col.sortValue!(a)
    const bv = col.sortValue!(b)
    const r = av < bv ? -1 : av > bv ? 1 : 0
    return sort!.dir === 'asc' ? r : -r
  })
}

/** One table for every list in the portal: selection, sorting, row click and a Load more button and a rows-per-page choice. */
export function DataTable<T extends { id: string }>({
  columns,
  rows,
  selected,
  onSelectedChange,
  onRowClick,
  pageSize = 8,
  dense = false,
  empty,
  highlightId,
  loading = false,
  sort: sortProp,
  onSortChange,
  selectAllRows = false,
}: {
  columns: Column<T>[]
  rows: T[]
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  onRowClick?: (row: T) => void
  pageSize?: number
  dense?: boolean
  empty?: React.ReactNode
  highlightId?: string
  loading?: boolean
  /** Pass with onSortChange to own the sort order; otherwise the table keeps it. */
  sort?: SortState
  onSortChange?: (sort: SortState) => void
  /** The header checkbox selects every row, not only the ones shown. */
  selectAllRows?: boolean
}) {
  const [ownSort, setOwnSort] = useState<SortState>(null)
  const sort = sortProp !== undefined ? sortProp : ownSort
  const setSort = onSortChange ?? setOwnSort
  // How many rows may show. Load more steps up to the next size, so the highlighted size always matches what you see.
  const [shown, setShown] = useState(PAGE_SIZES.includes(pageSize) ? pageSize : PAGE_SIZES[0])
  const tier = PAGE_SIZES.find((n) => n >= shown) ?? shown
  const next = PAGE_SIZES.find((n) => n > shown) ?? shown + PAGE_SIZES[PAGE_SIZES.length - 1]

  const sorted = useMemo(() => sortRows(rows, columns, sort), [rows, sort, columns])

  const visible = sorted.slice(0, shown)
  const remaining = Math.max(0, sorted.length - visible.length)
  const selectable = !!onSelectedChange
  const scope = selectAllRows ? sorted : visible
  const allShown = scope.length > 0 && scope.every((r) => selected?.includes(r.id))

  // Columns share the width by count: the first (the name) takes a bit more, the rest take equal shares, unless a column sets its own width.
  const weights: number[] = columns.map((c, i) => (c.width ? 0 : i === 0 ? 1.6 : 1))
  const weightTotal = weights.reduce((a, b) => a + b, 0) || 1
  const hide = (h?: Column<T>['hideBelow']) =>
    h === 'md' ? 'hidden md:table-cell' : h === 'lg' ? 'hidden lg:table-cell' : h === 'xl' ? 'hidden xl:table-cell' : ''
  const pad = dense ? 'py-2.5' : 'py-3.5'

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <AnimatePresence mode="wait" initial={false}>
      {loading ? (
        <motion.div
          key="skeleton"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          aria-busy="true"
          aria-label="Loading"
          className="divide-y divide-line"
        >
          <div className="h-[45px] bg-surface-2/50" />
          {Array.from({ length: Math.min(pageSize, 6) }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-4">
              <div className="h-4 w-4 rounded bg-surface-2" />
              <div className="h-8 w-8 animate-pulse rounded-full bg-surface-2" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-[40%] animate-pulse rounded-full bg-surface-2" />
                <div className="h-2.5 w-[25%] animate-pulse rounded-full bg-surface-2" />
              </div>
              <div className="hidden h-5 w-16 animate-pulse rounded-full bg-surface-2 md:block" />
              <div className="hidden h-3 w-20 animate-pulse rounded-full bg-surface-2 lg:block" />
            </div>
          ))}
        </motion.div>
      ) : (
      <motion.div
        key="table"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="overflow-x-auto"
      >
        <table className="w-full table-fixed text-left text-[13.5px]" style={{ minWidth: columns.length * 150 + (selectable ? 64 : 0) }}>
          <colgroup>
            {selectable && <col style={{ width: 64 }} />}
            {columns.map((c, i) => (
              <col key={c.id} style={{ width: c.width ?? `${(weights[i] / weightTotal) * 100}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line text-[11.5px] uppercase tracking-[0.06em] text-fg-subtle">
              {selectable && (
                <th className="w-16 pl-8 pr-0 align-middle">
                  <input
                    type="checkbox"
                    aria-label={selectAllRows ? 'Select all' : 'Select all shown'}
                    checked={allShown}
                    onChange={() =>
                      onSelectedChange!(
                        allShown
                          ? (selected ?? []).filter((id) => !scope.some((r) => r.id === id))
                          : Array.from(new Set([...(selected ?? []), ...scope.map((r) => r.id)])),
                      )
                    }
                    className="block h-4 w-4 cursor-pointer rounded accent-[#0b3d2e]"
                  />
                </th>
              )}
              {columns.map((c, ci) => {
                const active = sort?.id === c.id
                return (
                  <th
                    key={c.id}
                    className={`whitespace-nowrap py-3 align-middle font-medium ${ci === columns.length - 1 ? 'pl-6 pr-12' : 'px-6'} ${c.align === 'right' ? 'text-right' : ''} ${hide(c.hideBelow)}`}
                  >
                    {c.sortValue ? (
                      <button
                        onClick={() => {
                          setSort(active ? (sort!.dir === 'asc' ? { id: c.id, dir: 'desc' } : null) : { id: c.id, dir: 'asc' })
                        }}
                        className={`inline-flex items-center gap-1 [text-transform:inherit] hover:text-fg ${active ? 'text-fg' : ''}`}
                      >
                        {c.header}
                        {active && (sort!.dir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const isSel = selected?.includes(row.id)
              return (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row)}
                  className={`border-b border-line/60 last:border-0 transition-colors duration-150 ease-out ${
                    onRowClick ? 'cursor-pointer hover:bg-surface-2/50' : ''
                  } ${isSel ? 'bg-mint/40' : ''} ${row.id === highlightId ? 'bg-lime/25' : ''}`}
                >
                  {selectable && (
                    <td className="pl-8 pr-0 align-middle" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label="Select row"
                        checked={!!isSel}
                        onChange={() =>
                          onSelectedChange!(isSel ? selected!.filter((id) => id !== row.id) : [...(selected ?? []), row.id])
                        }
                        className="block h-4 w-4 cursor-pointer rounded accent-[#0b3d2e]"
                      />
                    </td>
                  )}
                  {columns.map((c, ci) => (
                    <td key={c.id} className={`overflow-hidden text-ellipsis align-middle ${ci === columns.length - 1 ? 'pl-6 pr-12' : 'px-6'} ${pad} ${c.align === 'right' ? 'text-right' : ''} ${hide(c.hideBelow)}`}>
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
        <AnimatePresence>
          {visible.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="px-6 py-16 text-center text-[14px] text-fg-muted"
            >
              {empty ?? 'Nothing here yet.'}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-line/60 py-2.5 pl-8 pr-12 text-[12.5px] text-fg-muted">
        <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <div role="group" aria-label="Rows per page" className="flex items-center gap-0.5">
              {PAGE_SIZES.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={n === tier}
                  onClick={() => {
                    setShown(n)
                  }}
                  className={`h-8 min-w-9 rounded-lg px-2 text-[13px] font-medium tabular-nums transition-colors duration-150 ${n === tier ? 'bg-forest text-white' : 'text-fg-muted hover:bg-surface-2 hover:text-fg'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span aria-live="polite">
          {sorted.length === 0 ? '0 results' : `Showing ${visible.length} of ${sorted.length}`}
          {selected && selected.length > 0 && <span className="font-semibold text-fg"> · {selected.length} selected</span>}
          </span>
          {remaining > 0 && (
            <Button variant="secondary" size="sm" onClick={() => setShown(next)}>
              Load {Math.min(next - shown, remaining)} more
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
