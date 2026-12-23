import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { ListScreen } from '@/components/ui/ListScreen';
import { Badge, Card } from '@/components/ui/parts';
import { Field, Select } from '@/components/ui/Field';
import { findDonors, type BloodDonor } from '@/lib/bloodMatch';

const today = () => new Date().toLocaleDateString('en-CA');

export function BloodDonors() {
  const router = useRouter();
  const { bloodDonors, addBloodDonor, deleteBloodDonor, patients } = useMonitoring();

  return (
    <div className="space-y-6">
      <Matcher donors={bloodDonors} patients={patients} onOpen={id => router.push(`/blood-donors/${id}/edit`)} />
      <ListScreen<BloodDonor>
        title="Blood Donor Register"
        description="People willing to be called when a patient needs their blood."
        noun="donor"
        items={bloodDonors}
        tabs={{ allLabel: 'All donors', of: d => d.status, options: ['Available', 'Deferred', 'Inactive'].map(s => ({ id: s, label: s })) }}
        fields={[
          { id: 'type', label: 'Blood type', get: d => d.bloodType },
          { id: 'rare', label: 'Rare phenotype', get: d => d.rarePhenotype || 'None' },
          { id: 'city', label: 'City', get: d => d.city },
        ]}
        searchText={d => `${d.name} ${d.city} ${d.phone}`}
        searchPlaceholder="Search name, city or phone"
        create={{ label: 'Add Donor', icon: <Plus size={16} />, path: '/blood-donors/new' }}
        editPath={id => `/blood-donors/${id}/edit`}
        csv={{
          filename: 'blood-donors.csv',
          header: ['Name', 'Blood type', 'Rare phenotype', 'City', 'Status', 'Last donation'],
          row: d => [d.name, d.bloodType, d.rarePhenotype ?? '', d.city, d.status, d.lastDonation ?? ''],
        }}
        onDelete={deleteBloodDonor}
        onRestore={addBloodDonor}
        columns={[
          { id: 'name', header: 'Donor', sortValue: d => d.name.toLowerCase(), cell: d => <span className="font-semibold">{d.name}</span> },
          { id: 'type', header: 'Blood type', sortValue: d => d.bloodType, cell: d => <Badge tone="rose">{d.bloodType}</Badge> },
          { id: 'rare', header: 'Rare / negative for', cell: d => <span className="text-fg-muted">{[d.rarePhenotype, d.antigenNegative?.join(', ')].filter(Boolean).join(' · ') || '—'}</span> },
          { id: 'city', header: 'City', sortValue: d => d.city, cell: d => d.city, hideBelow: 'lg' },
          { id: 'last', header: 'Last donation', sortValue: d => d.lastDonation ?? '', cell: d => d.lastDonation || '—', hideBelow: 'xl' },
          { id: 'status', header: 'Status', width: '170px', sortValue: d => d.status, cell: d => <Badge tone={d.status === 'Available' ? 'green' : d.status === 'Deferred' ? 'amber' : 'neutral'} dot>{d.status}</Badge> },
        ]}
      />
    </div>
  );
}

/** Pick a patient, get the donors worth calling. */
function Matcher({ donors, patients, onOpen }: {
  donors: BloodDonor[];
  patients: ReturnType<typeof useMonitoring>['patients'];
  onOpen: (id: string) => void;
}) {
  const [patientId, setPatientId] = useState('');
  const patient = patients.find(p => p.id === patientId);
  const results = patient?.bloodType ? findDonors(patient, donors, today()) : [];
  const ready = results.filter(r => r.barriers.length === 0).length;

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Find a match</h2>
          <p className="mt-1 text-[13.5px] text-fg-muted">Red cell screening from recorded results. Always confirm with a laboratory crossmatch.</p>
        </div>
        <div className="w-full lg:w-[340px]">
          <Field label="Patient who needs blood">
            <Select aria-label="Patient who needs blood" value={patientId} onChange={e => setPatientId(e.target.value)}>
              <option value="">Select patient…</option>
              {patients.map(p => <option key={p.id} value={p.id}>{`${p.name} (${p.mrn})`}</option>)}
            </Select>
          </Field>
        </div>
      </div>

      {patient && <div className="mt-5 border-t border-line pt-5">
        {!patient.bloodType ? <p className="text-[13.5px] text-amber">No blood type is recorded for this patient. Add it on the patient record first.</p> : <>
          <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
            <Badge tone="rose">{patient.bloodType}</Badge>
            {patient.rarePhenotype && <Badge tone="amber">{patient.rarePhenotype}</Badge>}
            {!!patient.antigenNegative?.length && <Badge tone="sky">Negative for {patient.antigenNegative.join(', ')}</Badge>}
            <span aria-live="polite" className="text-fg-muted">{ready} ready to call, {results.length - ready} compatible but not available</span>
          </div>
          {results.length === 0 ? <p className="py-6 text-center text-[13.5px] text-fg-muted">No compatible donor in the register. Contact your blood service&apos;s rare donor programme.</p> : (
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
              {results.map(({ donor, barriers }) => <li key={donor.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <button onClick={() => onOpen(donor.id)} className="min-w-0 text-left">
                  <span className="block text-[14px] font-semibold">{donor.name} · {donor.bloodType}</span>
                  <span className="block text-[12.5px] text-fg-muted">{[donor.city, donor.rarePhenotype, donor.lastDonation && `last gave ${donor.lastDonation}`].filter(Boolean).join(' · ')}</span>
                </button>
                {barriers.length ? <Badge tone="amber">{barriers.join(', ')}</Badge> : (
                  <a href={`tel:${donor.phone}`} className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-1.5 text-[13px] font-semibold text-white">
                    <Phone size={13} /> {donor.phone}
                  </a>
                )}
              </li>)}
            </ul>
          )}
        </>}
      </div>}
    </Card>
  );
}
