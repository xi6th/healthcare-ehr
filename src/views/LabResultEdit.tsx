import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { LabResult, type LabCorrection } from '@/data/mock';

const DEFAULT_LAB_RESULT: LabResult = {
  id: '',
  patientId: '',
  testName: '',
  date: new Date().toISOString().split('T')[0],
  status: 'Pending',
  value: '',
  range: '',
  unit: '',
  doctorNotes: '',
  orderedBy: 'Dr. Smith'
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection, Placeholder } from '@/components/ui/FormSection';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { EntryList } from '@/components/ui/EntryList';

export function LabResultEdit() {
  const params = useParams();
  const id = params.id as string;
  const { labResults, addLabResult, updateLabResult } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingLabResult = labResults.find(l => l.id === id);

  const [formData, setFormData] = useState<LabResult>(
    isCreateMode ? DEFAULT_LAB_RESULT : (existingLabResult || labResults[0])
  );

  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);
  const [activeTab, setActiveTab] = useState('details');

  const previous = labResults.filter(l => l.patientId === formData.patientId && l.testName === formData.testName && l.id !== formData.id);

  const tabs = [
    { id: 'details', label: 'Test Details' },
    { id: 'results', label: 'Results' },
    { id: 'annotations', label: 'Annotations' },
    { id: 'history', label: 'History' },
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newLabResult: LabResult = {
        ...formData,
        id: Date.now().toString(),
        patientId: formData.patientId || 'P001'
      };
      addLabResult(newLabResult);
    } else {
      updateLabResult(formData);
    }
  };

  const updateField = (field: keyof LabResult, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <EditPage
      backLabel="Lab Results"
      backHref="/labs"
      redirectTo="/labs"
      noun="lab result"
      title={isCreateMode ? 'New Lab Result' : 'Edit Lab Result'}
      subtitle={`${formData.testName || 'Unnamed Test'} • ${formData.status}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'details' && (
        <FormSection title="Test Information">
          <Field label="Patient ID">
            <Input type="text" value={formData.patientId} onChange={(e) => updateField('patientId', e.target.value)} placeholder="P001" aria-label="Patient ID" />
          </Field>
          <Field label="Test Name">
            <Input type="text" value={formData.testName} onChange={(e) => updateField('testName', e.target.value)} placeholder="CBC with Diff" aria-label="Test Name" />
          </Field>
          <Field label="Date">
            <Input type="date" value={formData.date} onChange={(e) => updateField('date', e.target.value)} aria-label="Date" />
          </Field>
          <Field label="Status">
            <Select value={formData.status} onChange={(e) => updateField('status', e.target.value as 'Pending' | 'Completed' | 'Reviewed')} aria-label="Status">
              <option>Pending</option>
              <option>Completed</option>
              <option>Reviewed</option>
            </Select>
          </Field>
          <Field label="Ordered By" span="full">
            <Input type="text" value={formData.orderedBy} onChange={(e) => updateField('orderedBy', e.target.value)} placeholder="Dr. Smith" aria-label="Ordered By" />
          </Field>
        </FormSection>
      )}

      {activeTab === 'results' && (
        <FormSection title="Result Values" columns={3}>
          <Field label="Value">
            <Input type="text" value={formData.value || ''} onChange={(e) => updateField('value', e.target.value)} placeholder="e.g., 4.5" aria-label="Value" />
          </Field>
          <Field label="Unit">
            <Input type="text" value={formData.unit || ''} onChange={(e) => updateField('unit', e.target.value)} placeholder="e.g., million/uL" aria-label="Unit" />
          </Field>
          <Field label="Reference Range">
            <Input type="text" value={formData.range || ''} onChange={(e) => updateField('range', e.target.value)} placeholder="e.g., 4.5-11.0" aria-label="Reference Range" />
          </Field>
        </FormSection>
      )}

      {activeTab === 'annotations' && (
        <FormSection title="Doctor Notes" columns={1}>
          <Textarea value={formData.doctorNotes || ''} onChange={(e) => updateField('doctorNotes', e.target.value)} rows={6} placeholder="Add clinical notes or observations..." aria-label="Doctor notes" />
        </FormSection>
      )}

      {activeTab === 'history' && <>
        <FormSection title="Previous Results" description="Earlier results of this test for the same patient." columns={1}>
          {previous.length === 0 ? <Placeholder>No other results of this test for this patient.</Placeholder> : <ul className="divide-y divide-line rounded-xl border border-line">
            {previous.map(l => <li key={l.id} className="flex flex-wrap justify-between gap-2 px-4 py-3 text-[13.5px]">
              <span className="font-semibold">{l.date}</span>
              <span className="text-fg-muted">{[l.value, l.unit].filter(Boolean).join(' ') || 'No value'} · {l.status}</span>
            </li>)}
          </ul>}
        </FormSection>
        <FormSection title="Corrected Reports" description="Keep the original value alongside the correction, and tell the ordering provider." columns={1}>
          <EntryList<LabCorrection>
            noun="correction"
            empty="This report has not been corrected."
            items={formData.corrections || []}
            onAdd={(item) => setFormData(prev => ({ ...prev, value: item.correctedValue, corrections: [...(prev.corrections || []), item] }))}
            note="Adding a correction also updates the result value. Use Save changes to keep it."
            fields={[
              { key: 'date', label: 'Corrected on', type: 'datetime-local', required: true },
              { key: 'correctedBy', label: 'Corrected by', required: true },
              { key: 'previousValue', label: 'Original value', required: true, initial: formData.value },
              { key: 'correctedValue', label: 'Corrected value', required: true },
              { key: 'notifiedTo', label: 'Provider notified', required: true, initial: formData.orderedBy },
              { key: 'reason', label: 'Reason', type: 'textarea', required: true, full: true },
            ]}
            summary={(x) => ({
              title: `${x.previousValue} → ${x.correctedValue}`,
              meta: [x.date.replace('T', ' '), `by ${x.correctedBy}`, `notified ${x.notifiedTo}`],
              note: x.reason,
              badge: { label: 'Corrected', tone: 'amber' },
            })}
          />
        </FormSection>
      </>}
    </EditPage>
  );
}
