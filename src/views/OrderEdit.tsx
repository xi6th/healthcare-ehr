import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Order, type OrderResult } from '@/data/mock';

const DEFAULT_ORDER: Order = {
  id: '',
  type: 'Lab',
  name: '',
  patientId: '',
  patientName: '',
  priority: 'Routine',
  status: 'Pending',
  orderedBy: 'Dr. Smith',
  date: new Date().toISOString().split('T')[0],
  instructions: ''
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection } from '@/components/ui/FormSection';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { EntryFields, checkEntry, type EntryField } from '@/components/ui/EntryList';

const critical = (d: Record<string, string>) => d.interpretation === 'Critical';
const RESULT_FIELDS: EntryField[] = [
  { key: 'resultedAt', label: 'Resulted', type: 'datetime-local', required: true },
  { key: 'performedBy', label: 'Performed or read by', required: true },
  { key: 'interpretation', label: 'Interpretation', type: 'select', required: true, options: ['Normal', 'Abnormal', 'Critical', 'Inconclusive'] },
  { key: 'findings', label: 'Findings', type: 'textarea', required: true, full: true },
  { key: 'impression', label: 'Impression', type: 'textarea', required: true, full: true },
  { key: 'communicatedTo', label: 'Communicated to', required: true, when: critical },
  { key: 'communicationMode', label: 'How', type: 'select', required: true, options: ['Phone', 'In person', 'Secure message'], when: critical },
  { key: 'communicatedAt', label: 'Communicated at', type: 'datetime-local', required: true, when: critical },
];

export function OrderEdit() {
  const params = useParams();
  const id = params.id as string;
  const { orders, addOrder, updateOrder } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingOrder = orders.find(o => o.id === id);

  const [formData, setFormData] = useState<Order>(
    isCreateMode ? DEFAULT_ORDER : (existingOrder || orders[0])
  );

  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);
  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Order Details' },
    { id: 'instructions', label: 'Instructions' },
    { id: 'status', label: 'Status' },
    { id: 'results', label: 'Results' },
  ];

  const [resultErrors, setResultErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    // A report is optional, but a started one must be complete.
    const started = Object.values(formData.result ?? {}).some(Boolean);
    const found = started ? checkEntry(RESULT_FIELDS, formData.result as unknown as Record<string, string>) : {};
    setResultErrors(found);
    if (Object.keys(found).length) {
      setActiveTab('results');
      return false;
    }
    if (isCreateMode) {
      const newOrder: Order = {
        ...formData,
        id: Date.now().toString(),
        patientId: formData.patientId || 'P001'
      };
      addOrder(newOrder);
    } else {
      updateOrder(formData);
    }
  };

  const updateField = (field: keyof Order, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <EditPage
      backLabel="Orders"
      backHref="/orders"
      redirectTo="/orders"
      noun="order"
      title={isCreateMode ? 'New Order' : 'Edit Order'}
      subtitle={`${formData.type} • ${formData.priority}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'details' && (
        <FormSection title="Order Information">
          <Field label="Patient ID">
            <Input type="text" value={formData.patientId} onChange={(e) => updateField('patientId', e.target.value)} placeholder="P001" aria-label="Patient ID" />
          </Field>
          <Field label="Patient Name">
            <Input type="text" value={formData.patientName} onChange={(e) => updateField('patientName', e.target.value)} placeholder="John Doe" aria-label="Patient Name" />
          </Field>
          <Field label="Order Name" span="full">
            <Input type="text" value={formData.name} onChange={(e) => updateField('name', e.target.value)} placeholder="CBC with Diff" aria-label="Order Name" />
          </Field>
          <Field label="Type">
            <Select value={formData.type} onChange={(e) => updateField('type', e.target.value as Order['type'])} aria-label="Type">
              <option>Lab</option>
              <option>Imaging</option>
              <option>Medication</option>
              <option>Procedure</option>
              <option>Consult</option>
            </Select>
          </Field>
          <Field label="Priority">
            <Select value={formData.priority} onChange={(e) => updateField('priority', e.target.value as Order['priority'])} aria-label="Priority">
              <option>Routine</option>
              <option>Urgent</option>
              <option>STAT</option>
            </Select>
          </Field>
          <Field label="Ordered By">
            <Input type="text" value={formData.orderedBy} onChange={(e) => updateField('orderedBy', e.target.value)} placeholder="Dr. Smith" aria-label="Ordered By" />
          </Field>
          <Field label="Date">
            <Input type="date" value={formData.date} onChange={(e) => updateField('date', e.target.value)} aria-label="Date" />
          </Field>
        </FormSection>
      )}

      {activeTab === 'instructions' && (
        <FormSection title="Instructions" columns={1}>
          <Textarea value={formData.instructions || ''} onChange={(e) => updateField('instructions', e.target.value)} rows={6} placeholder="Special instructions..." aria-label="Instructions" />
        </FormSection>
      )}

      {activeTab === 'status' && (
        <FormSection title="Current Status">
          <Field label="Status">
            <Select value={formData.status} onChange={(e) => updateField('status', e.target.value as Order['status'])} aria-label="Status">
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </Select>
          </Field>
        </FormSection>
      )}

      {activeTab === 'results' && <FormSection title="Result Report" description="Keep findings factual; the impression says what they mean and what to do next." columns={1}>
        <EntryFields
          draft={(formData.result ?? {}) as unknown as Record<string, string>}
          onChange={(key, value) => setFormData(prev => ({ ...prev, result: { ...prev.result, [key]: value } as OrderResult }))}
          errors={resultErrors}
          fields={RESULT_FIELDS}
        />
      </FormSection>}
    </EditPage>
  );
}
