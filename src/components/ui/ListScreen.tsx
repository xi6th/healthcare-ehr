'use client'

import React, { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Edit, Trash2 } from 'lucide-react'

import { Button } from './Button'
import { DataTable, sortRows, type Column, type SortState } from './DataTable'
import { FilterBar, applyFilters, uniqueValues, type FilterRules } from './FilterBar'
import { PageHeader, Tabs } from './parts'
import { useToast } from './toast'

/** A list page: header with status tabs, search and filters, a bulk action bar and the table. */
export function ListScreen<T extends { id: string }>({
  title,
  description,
  summary,
  items,
  columns,
  noun,
  nouns = `${noun}s`,
  tabs,
  fields = [],
  searchText,
  searchPlaceholder,
  create,
  editPath,
  csv,
  onDelete,
  canDelete = () => true,
  onRestore,
  defaultSort = null,
}: {
  title: string
  description: string
  /** Anything to show between the header and the list. */
  summary?: React.ReactNode
  items: T[]
  columns: Column<T>[]
  /** Singular and plural names used in messages. */
  noun: string
  nouns?: string
  tabs?: { allLabel: string; of: (row: T) => string; options: { id: string; label: string }[] }
  fields?: { id: string; label: string; get: (row: T) => string }[]
  searchText: (row: T) => string
  searchPlaceholder: string
  create: { label: string; icon: React.ReactNode; path: string }
  editPath: (id: string) => string
  csv?: { filename: string; header: string[]; row: (item: T) => unknown[] }
  onDelete: (id: string) => void
  canDelete?: (row: T) => boolean
  /** Pass only when adding a deleted item back restores it completely; enables Undo. */
  onRestore?: (item: T) => void
  defaultSort?: SortState
}) {
  const router = useRouter()
  const toast = useToast()
  const [view, setView] = useState('all')
  const [query, setQuery] = useState('')
  const [rules, setRules] = useState<FilterRules>({})
  const [sort, setSort] = useState<SortState>(defaultSort)
  const [selected, setSelected] = useState<string[]>([])

  const rows = applyFilters(
    items.filter((item) => view === 'all' || tabs?.of(item) === view),
    rules,
    (item, id) => fields.find((f) => f.id === id)!.get(item),
    query,
    searchText,
  )
  const filterFields = useMemo(
    () => fields.map((f) => ({ id: f.id, label: f.label, options: uniqueValues(items.map(f.get)) })),
    [fields, items],
  )
  const count = (n: number) => `${n} ${n === 1 ? noun : nouns}`

  const exportCsv = () => {
    if (!csv) return
    const sorted = sortRows(rows, columns, sort)
    const data = selected.length > 0 ? sorted.filter((r) => selected.includes(r.id)) : sorted
    const text = [csv.header.join(','), ...data.map((r) => csv.row(r).join(','))].join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv' }))
    const a = document.createElement('a')
    a.href = url
    a.download = csv.filename
    a.click()
    URL.revokeObjectURL(url)
    toast(`Exported ${count(data.length)} to ${csv.filename}`)
  }

  const bulkEdit = () => {
    if (selected.length === 1) router.push(editPath(selected[0]))
    else alert(`Please select exactly one ${noun} to edit`)
  }

  const bulkDelete = () => {
    if (!confirm(`Are you sure you want to delete ${selected.length} ${noun}(s)?`)) return
    const gone = items.filter((item) => selected.includes(item.id) && canDelete(item))
    gone.forEach((item) => onDelete(item.id))
    setSelected([])
    if (gone.length === 0) {
      toast(`No ${nouns} were deleted`, { tone: 'error' })
      return
    }
    toast(`Deleted ${count(gone.length)}`, {
      action: onRestore && { label: 'Undo', onClick: () => gone.forEach(onRestore) },
    })
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            {csv && (
              <Button variant="secondary" icon={<Download size={15} />} onClick={exportCsv}>
                Export
              </Button>
            )}
            <Button icon={create.icon} onClick={() => router.push(create.path)}>
              {create.label}
            </Button>
          </>
        }
        tabs={
          tabs && (
            <Tabs
              className="border-b border-line"
              value={view}
              onChange={(v) => {
                setView(v)
                setSelected([])
              }}
              tabs={[{ id: 'all', label: tabs.allLabel }, ...tabs.options].map((t) => ({
                ...t,
                count: t.id === 'all' ? items.length : items.filter((item) => tabs.of(item) === t.id).length,
              }))}
            />
          )
        }
      />

      {summary}

      <FilterBar
        query={query}
        onQuery={setQuery}
        rules={rules}
        onRules={setRules}
        fields={filterFields}
        placeholder={searchPlaceholder}
        resultCount={rows.length}
      />

      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-wrap items-center gap-2 rounded-2xl bg-forest px-4 py-2.5 text-white"
          >
            <span className="mr-2 text-[13.5px] font-semibold">{selected.length} selected</span>
            <BulkButton icon={<Edit size={14} />} onClick={bulkEdit}>
              Edit
            </BulkButton>
            {csv && (
              <BulkButton icon={<Download size={14} />} onClick={exportCsv}>
                Export
              </BulkButton>
            )}
            <BulkButton icon={<Trash2 size={14} />} onClick={bulkDelete}>
              Delete
            </BulkButton>
            <button onClick={() => setSelected([])} className="ml-auto text-[13px] font-semibold text-white/70 hover:text-white">
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <DataTable<T>
        columns={columns}
        rows={rows}
        selected={selected}
        onSelectedChange={setSelected}
        selectAllRows
        sort={sort}
        onSortChange={setSort}
        pageSize={10}
        onRowClick={(r) => router.push(editPath(r.id))}
        empty={
          <div>
            <div className="text-[16px] font-bold text-fg">{items.length ? `No ${nouns} match` : `No ${nouns} yet`}</div>
            <p className="mt-1">{items.length ? 'Try another view or clear the search and filters.' : `Use “${create.label}” to add the first one.`}</p>
          </div>
        }
      />
    </div>
  )
}

function BulkButton({ icon, children, onClick }: { icon: React.ReactNode; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 ease-out hover:bg-white/20"
    >
      {icon}
      {children}
    </button>
  )
}
