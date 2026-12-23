'use client'

/** The patient's own pages. */
import React from 'react'
import { Calendar, FileText, Video } from 'lucide-react'

import { Badge, Item, List, Panel, Tile } from '@/components/ui/dashboard'
import { Prescriptions } from '@/components/ui/features'
import { PageHeader } from '@/components/ui/parts'
import { MEDICINES, RESULTS, VISITS } from '@/data/patientSample'

const NOTE = 'Sample information. Call the clinic to make a change.'

export function MyVisits() {
  return (
    <div className="space-y-4">
      <PageHeader title="My visits" description={NOTE} />
      <Panel title="Upcoming">
        <List empty="No visits booked.">
          {VISITS.map((v) => (
            <Item key={v.id} lead={<Tile>{v.location === 'Telemedicine' ? <Video size={15} /> : <Calendar size={15} />}</Tile>}
              title={`${v.type} with ${v.doctor}`} detail={`${v.date} at ${v.time} · ${v.location}`} />
          ))}
        </List>
      </Panel>
    </div>
  )
}

export function MyMedicines() {
  return (
    <div className="space-y-4">
      <PageHeader title="My medicines" description={NOTE} />
      <Prescriptions medicines={MEDICINES} />
    </div>
  )
}

export function MyResults() {
  return (
    <div className="space-y-4">
      <PageHeader title="My results" description={NOTE} />
      <Panel title="Recent results">
        <List empty="No results yet.">
          {RESULTS.map((r) => (
            <Item key={r.id} lead={<Tile><FileText size={15} /></Tile>} title={r.test} detail={r.date}
              end={<Badge tone={r.status === 'normal' ? 'green' : 'amber'}>{r.status === 'normal' ? 'Normal' : 'Discuss with your doctor'}</Badge>} />
          ))}
        </List>
      </Panel>
    </div>
  )
}
