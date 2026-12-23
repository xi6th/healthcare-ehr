'use client'

/** The wall of trend charts at the foot of each dashboard, drawn from the sample history. */
import React from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/shadcn/chart'
import { TRENDS, type Spec } from '@/data/analytics'
import { Badge, Panel } from './dashboard'
import { SERIES } from './charts'
import { cn } from '@/lib/utils'

const SPAN = { 4: 'lg:col-span-4', 6: 'lg:col-span-6', 8: 'lg:col-span-8', 12: 'lg:col-span-12' }
const axis = { tickLine: false, axisLine: false, tickMargin: 8, fontSize: 11 } as const

function Chart({ spec }: { spec: Spec }) {
  const keys = Object.keys(spec.series)
  const config: ChartConfig = Object.fromEntries(keys.map((k, i) => [k, { label: spec.series[k], color: SERIES[i % SERIES.length] }]))
  const colour = (k: string) => `var(--color-${k})`
  const margin = { top: 4, right: 8, left: -8, bottom: 0 }
  // Recharts reads its parts from direct children, so these are elements rather than wrappers.
  const grid = <CartesianGrid vertical={false} stroke="rgb(var(--c-line))" strokeDasharray="3 4" />
  const x = <XAxis dataKey="label" minTickGap={8} {...axis} />
  const y = <YAxis allowDecimals={false} width={48} {...axis} />
  const tip = <ChartTooltip content={<ChartTooltipContent />} />
  const legend = keys.length > 1 ? <ChartLegend content={<ChartLegendContent />} /> : null

  let chart: React.ReactElement
  if (spec.kind === 'donut') {
    const total = spec.data.reduce((n, d) => n + Number(d.value), 0)
    return (
      <div className="flex flex-1 flex-col justify-center">
        <ChartContainer config={{}} className="mx-auto aspect-square h-44">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="label" />} />
            <Pie data={spec.data} dataKey="value" nameKey="label" innerRadius={52} outerRadius={80} paddingAngle={3} cornerRadius={5} strokeWidth={0}>
              {spec.data.map((d, i) => <Cell key={d.label} fill={SERIES[i % SERIES.length]} />)}
            </Pie>
          </PieChart>
        </ChartContainer>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11.5px] text-fg-subtle">
          {spec.data.map((d, i) => (
            <li key={d.label} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: SERIES[i % SERIES.length] }} />
              {d.label} {Math.round((Number(d.value) / total) * 100)}%
            </li>
          ))}
        </ul>
      </div>
    )
  } else if (spec.kind === 'radar') {
    chart = (
      <RadarChart data={spec.data} outerRadius="70%">
        <PolarGrid stroke="rgb(var(--c-line-2))" />
        <PolarAngleAxis dataKey="label" fontSize={10.5} />
        {tip}
        {legend}
        {keys.map((k, i) => <Radar key={k} dataKey={k} stroke={colour(k)} strokeWidth={1.8} fill={colour(k)} fillOpacity={i ? 0 : 0.22} />)}
      </RadarChart>
    )
  } else if (spec.kind === 'area') {
    chart = (
      <AreaChart data={spec.data} margin={margin}>
        {grid}{x}{y}{tip}{legend}
        {keys.map((k) => <Area key={k} dataKey={k} type="monotone" stackId={spec.stacked ? 'all' : undefined} stroke={colour(k)} strokeWidth={2} fill={colour(k)} fillOpacity={0.18} />)}
      </AreaChart>
    )
  } else if (spec.kind === 'line') {
    chart = (
      <LineChart data={spec.data} margin={margin}>
        {grid}{x}
        <YAxis width={48} domain={['auto', 'auto']} {...axis} />
        {tip}{legend}
        {keys.map((k) => <Line key={k} dataKey={k} type="monotone" stroke={colour(k)} strokeWidth={2.2} dot={{ r: 2.5 }} />)}
      </LineChart>
    )
  } else {
    chart = (
      <BarChart data={spec.data} margin={margin} barGap={3}>
        {grid}{x}{y}
        <ChartTooltip cursor={{ fill: 'rgb(var(--c-surface-2))' }} content={<ChartTooltipContent />} />
        {legend}
        {keys.map((k, i) => <Bar key={k} dataKey={k} stackId={spec.stacked ? 'all' : undefined} fill={colour(k)} maxBarSize={22} radius={spec.stacked && i < keys.length - 1 ? 0 : [5, 5, 0, 0]} />)}
      </BarChart>
    )
  }
  return <ChartContainer config={config} className="aspect-auto h-60 w-full">{chart}</ChartContainer>
}

export function Trends({ role }: { role: keyof typeof TRENDS }) {
  return (
    <section className="space-y-4 pt-3">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-[20px] font-semibold tracking-[-0.025em]">Trends</h2>
        <Badge tone="amber">Sample data, not from your records</Badge>
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        {TRENDS[role].map((spec) => (
          <Panel key={spec.title} title={spec.title} className={cn(SPAN[spec.span])}>
            <Chart spec={spec} />
          </Panel>
        ))}
      </div>
    </section>
  )
}
