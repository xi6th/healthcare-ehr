import React, { useState } from 'react';
import { Search, Pill, AlertTriangle, CheckCircle, History, FileText } from 'lucide-react';
import { patients } from '@/data/mock';import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { PageHeader, Card, Tabs } from '@/components/ui/parts';

export function EPrescribing() {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [medication, setMedication] = useState('');
  const [showInteraction, setShowInteraction] = useState(false);
  const handleMedicationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMedication(e.target.value);
    // Simulate interaction check
    if (e.target.value.toLowerCase().includes('aspirin')) {
      setShowInteraction(true);
    } else {
      setShowInteraction(false);
    }
  };
  return <div className="space-y-6">
      <PageHeader
        title="E-Prescribing"
        description="Create and manage digital prescriptions"
        actions={
          <>
            <Button icon={<History size={15} />}>History</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prescription Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-bold text-fg mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-forest-3" />
              New Prescription
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Patient</label>
                <Select aria-label="Patient" value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}>
                  <option value="">Select Patient...</option>
                  {patients.map(p => <option key={p.id} value={p.id}>
                      {p.name} (MRN: {p.mrn})
                    </option>)}
                </Select>
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Medication</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <Input type="text" placeholder="Search drug name..." value={medication} onChange={handleMedicationSearch} className="pl-10" />
                </div>
              </div>

              {showInteraction && <div className="p-4 bg-amber-soft border border-amber/25 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-amber">
                      Drug Interaction Warning
                    </h4>
                    <p className="text-xs text-amber mt-1">
                      Potential interaction detected with patient&apos;s current
                      medication (Warfarin). Risk of increased bleeding.
                    </p>
                  </div>
                </div>}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold">Dosage</label>
                  <Input type="text" placeholder="e.g. 10mg" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold">Frequency</label>
                  <Select>
                    <option>Once Daily (QD)</option>
                    <option>Twice Daily (BID)</option>
                    <option>Three Times Daily (TID)</option>
                    <option>As Needed (PRN)</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold">Dispense Amount</label>
                  <Input type="number" placeholder="30" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold">Refills</label>
                  <Input type="number" placeholder="0" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Pharmacy Notes</label>
                <Textarea rows={3} />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <Button variant="secondary">Cancel</Button>
                <Button icon={<CheckCircle size={15} />}>Sign & Send</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-bold text-fg mb-4">Patient Allergies</h3>
            {selectedPatient ? <div className="space-y-2">
                <div className="p-3 bg-rose-soft border border-rose/25 rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-rose">
                    Penicillin
                  </span>
                  <span className="text-xs bg-surface px-2 py-0.5 rounded border border-rose/25 text-rose">
                    Severe
                  </span>
                </div>
              </div> : <p className="text-sm text-fg-muted italic">
                Select a patient to view allergies
              </p>}
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-bold text-fg mb-4">
              Recent Prescriptions
            </h3>
            <div className="space-y-3">
              <div className="p-3 border border-line rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-fg text-sm">
                    Lisinopril 10mg
                  </span>
                  <span className="text-xs text-fg-muted">Today</span>
                </div>
                <p className="text-xs text-fg-muted">
                  Sarah Jenkins • Dr. Reynolds
                </p>
              </div>
              <div className="p-3 border border-line rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-fg text-sm">
                    Metformin 500mg
                  </span>
                  <span className="text-xs text-fg-muted">Yesterday</span>
                </div>
                <p className="text-xs text-fg-muted">
                  Michael Ross • Dr. Chen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}