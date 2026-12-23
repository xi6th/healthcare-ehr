'use client'

/** Dashboard charts, on shadcn/ui's chart wrapper. */
import React, { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/shadcn/chart'
import { Panel } from './dashboard'
import type { Patient } from '@/data/mock'

/** Distinct in both themes; a series keeps its colour wherever it appears. */
export const SERIES = ['#1f9d6c', '#e0a12e', '#4a86e0', '#d9584c', '#8b6fd6']

export type SeriesDef = { key: string; label: string; color?: string }

const toConfig = (series: SeriesDef[]): ChartConfig =>
  Object.fromEntries(series.map((s, i) => [s.key, { label: s.label, color: s.color ?? SERIES[i % SERIES.length] }]))

const grid = <CartesianGrid vertical={false} stroke="rgb(var(--c-line))" strokeDasharray="3 4" />
const axis = { tickLine: false, axisLine: false, tickMargin: 8, fontSize: 11 } as const

const Empty = ({ children }: { children: string }) => <p className="grid h-64 place-items-center text-[13px] text-fg-subtle">{children}</p>

/** Columns per category: side by side, or stacked into one. `horizontal` lays categories down the side. */
export function ColumnChart({ title, data, series, stacked, horizontal, className, empty = 'Nothing to chart yet.' }: {
  title: string
  data: Record<string, string | number>[]
  series: SeriesDef[]
  stacked?: boolean
  horizontal?: boolean
  className?: string
  empty?: string
}) {
  return (
    <Panel title={title} className={className}>
      {!data.length ? <Empty>{empty}</Empty> : (
        <ChartContainer config={toConfig(series)} className="aspect-auto h-64 w-full">
          <BarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 4, right: 8, left: horizontal ? 8 : -24, bottom: 0 }} barGap={4}>
            {/* Recharts reads its parts from direct children, so no fragments here. */}
            <CartesianGrid horizontal={!horizontal} vertical={!!horizontal} stroke="rgb(var(--c-line))" strokeDasharray="3 4" />
            <XAxis {...axis} {...(horizontal ? { type: 'number' as const, allowDecimals: false } : { dataKey: 'label', interval: 0 })} />
            <YAxis {...axis} {...(horizontal ? { type: 'category' as const, dataKey: 'label', width: 118, interval: 0 } : { allowDecimals: false })} />
            <ChartTooltip cursor={{ fill: 'rgb(var(--c-surface-2))' }} content={<ChartTooltipContent />} />
            {series.length > 1 && <ChartLegend content={<ChartLegendContent />} />}
            {series.map((s, i) => (
              <Bar key={s.key} dataKey={s.key} stackId={stacked ? 'all' : undefined} fill={`var(--color-${s.key})`} maxBarSize={horizontal ? 18 : 28}
                radius={stacked && i < series.length - 1 ? 0 : horizontal ? [0, 6, 6, 0] : [6, 6, 0, 0]} />
            ))}
          </BarChart>
        </ChartContainer>
      )}
    </Panel>
  )
}

/** One heart-rate line per monitored patient, drawn from the readings received since the page opened. */
export function HeartTrend({ patients, className }: { patients: Patient[]; className?: string }) {
  const watched = patients.filter((p) => p.isMonitored)
  const [readings, setReadings] = useState<Record<string, number>[]>([])

  useEffect(() => {
    const now: Record<string, number> = { t: Date.now() }
    for (const p of patients) if (p.isMonitored) now[`p${p.id}`] = Math.round(p.vitals.hr)
    setReadings((prev) => [...prev, now].slice(-30))
  }, [patients])

  const series = watched.map((p) => ({ key: `p${p.id}`, label: p.name }))
  const clock = (t: number) => new Date(t).toLocaleTimeString('en-GB')

  return (
    <Panel title="Heart rate, live (simulated)" link={{ href: '/vitals', label: 'Monitor' }} className={className}>
      {!watched.length ? <Empty>No patient is being monitored.</Empty> : (
        <ChartContainer config={toConfig(series)} className="aspect-auto h-64 w-full">
          <LineChart data={readings} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
            {grid}
            <XAxis dataKey="t" tickFormatter={clock} minTickGap={48} {...axis} />
            <YAxis domain={['dataMin - 5', 'dataMax + 5']} {...axis} />
            <ChartTooltip content={<ChartTooltipContent labelFormatter={(_, items) => clock(items[0]?.payload.t)} />} />
            <ChartLegend content={<ChartLegendContent />} />
            {series.map((s) => (
              <Line key={s.key} dataKey={s.key} type="monotone" stroke={`var(--color-${s.key})`} strokeWidth={2} dot={false} isAnimationActive={false} />
            ))}
          </LineChart>
        </ChartContainer>
      )}
    </Panel>
  )
}

/** Systolic and diastolic pressure side by side for each patient. */
export function PressureChart({ patients, className }: { patients: Patient[]; className?: string }) {
  const data = patients.slice(0, 6).map((p) => {
    const [systolic, diastolic] = (p.vitals?.bp ?? '').split('/').map(Number)
    return { label: p.name.split(' ')[0], systolic, diastolic }
  }).filter((d) => d.systolic)

  return <ColumnChart title="Blood pressure (mmHg)" className={className} data={data} empty="No readings recorded."
    series={[{ key: 'systolic', label: 'Systolic' }, { key: 'diastolic', label: 'Diastolic', color: '#8fd6b6' }]} />
}
