import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Plus, Trash2 } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { TreatmentPlan, type PlanMedication, type PlanApproval } from '@/data/mock';

const DEFAULT_TREATMENT_PLAN: TreatmentPlan = {
  id: '',
  patientId: '',
  diagnosis: '',
  planDetails: '',
  createdBy: 'Dr. Smith',
  createdAt: new Date().toISOString().split('T')[0],
  status: 'Draft',
  approvedBy: '',
  version: 1,
  goals: [''],
  timeline: {
    start: new Date().toISOString().split('T')[0],
    end: '',
    review: ''
  }
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection } from '@/components/ui/FormSection';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EntryList } from '@/components/ui/EntryList';

export function TreatmentPlanEdit() {
  const params = useParams();
  const id = params.id as string;
  const { treatmentPlans, addTreatmentPlan, updateTreatmentPlan } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingPlan = treatmentPlans.find(tp => tp.id === id);

  const [formData, setFormData] = useState<TreatmentPlan>(
    isCreateMode ? DEFAULT_TREATMENT_PLAN : (existingPlan || treatmentPlans[0])
  );

  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);
  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Plan Details' },
    { id: 'medications', label: 'Medications' },
    { id: 'goals', label: 'Goals' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'approvals', label: 'Approvals' },
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newPlan: TreatmentPlan = {
        ...formData,
        id: Date.now().toString(),
        patientId: formData.patientId || 'P001',
        goals: formData.goals.filter(g => g.trim() !== '')
      };
      addTreatmentPlan(newPlan);
    } else {
      updateTreatmentPlan({
        ...formData,
        goals: formData.goals.filter(g => g.trim() !== '')
      });
    }
  };

  const updateField = (field: keyof TreatmentPlan, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateTimelineField = (field: keyof TreatmentPlan['timeline'], value: string) => {
    setFormData(prev => ({
      ...prev,
      timeline: { ...prev.timeline, [field]: value }
    }));
  };

  const updateGoal = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.map((g, i) => i === index ? value : g)
    }));
  };

  const addGoal = () => {
    setFormData(prev => ({
      ...prev,
      goals: [...prev.goals, '']
    }));
  };

  const removeGoal = (index: number) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
  };

  return (
    <EditPage
      backLabel="Treatment Plans"
      backHref="/treatment-plans"
      redirectTo="/treatment-plans"
      noun="plan"
      title={isCreateMode ? 'New Treatment Plan' : 'Edit Treatment Plan'}
      subtitle={`v${formData.version} • ${formData.status}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'details' && (
        <FormSection title="Plan Information">
          <Field label="Patient ID">
            <Input type="text" value={formData.patientId} onChange={(e) => updateField('patientId', e.target.value)} placeholder="P001" aria-label="Patient ID" />
          </Field>
          <Field label="Diagnosis">
            <Input type="text" value={formData.diagnosis} onChange={(e) => updateField('diagnosis', e.target.value)} placeholder="e.g., Type 2 Diabetes Mellitus" aria-label="Diagnosis" />
          </Field>
          <Field label="Plan Details" span="full">
            <Textarea value={formData.planDetails} onChange={(e) => updateField('planDetails', e.target.value)} rows={6} placeholder="Detailed treatment plan..." aria-label="Plan Details" />
          </Field>
          <Field label="Created By">
            <Input type="text" value={formData.createdBy} onChange={(e) => updateField('createdBy', e.target.value)} placeholder="Dr. Smith" aria-label="Created By" />
          </Field>
          <Field label="Status">
            <Select value={formData.status} onChange={(e) => updateField('status', e.target.value as TreatmentPlan['status'])} aria-label="Status">
              <option>Draft</option>
              <option>Pending Approval</option>
              <option>Active</option>
              <option>Completed</option>
            </Select>
          </Field>
        </FormSection>
      )}

      {activeTab === 'goals' && (
        <FormSection title="Treatment Goals" columns={1}>
          {formData.goals.map((goal, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Input type="text" value={goal} onChange={(e) => updateGoal(idx, e.target.value)} placeholder={`Goal ${idx + 1}`} aria-label={`Goal ${idx + 1}`} />
              <Button variant="danger" onClick={() => removeGoal(idx)} aria-label={`Remove goal ${idx + 1}`} icon={<Trash2 size={15} />} />
            </div>
          ))}
          <div>
            <Button variant="secondary" size="sm" onClick={addGoal} icon={<Plus size={14} />}>Add Goal</Button>
          </div>
        </FormSection>
      )}

      {activeTab === 'timeline' && (
        <FormSection title="Timeline" columns={3}>
          <Field label="Start Date">
            <Input type="date" value={formData.timeline.start} onChange={(e) => updateTimelineField('start', e.target.value)} aria-label="Start Date" />
          </Field>
          <Field label="End Date">
            <Input type="date" value={formData.timeline.end} onChange={(e) => updateTimelineField('end', e.target.value)} aria-label="End Date" />
          </Field>
          <Field label="Review Date">
            <Input type="date" value={formData.timeline.review} onChange={(e) => updateTimelineField('review', e.target.value)} aria-label="Review Date" />
          </Field>
        </FormSection>
      )}

      {activeTab === 'medications' && <FormSection title="Plan Medications" description="What the plan starts, continues, changes or stops." columns={1}>
        <EntryList<PlanMedication>
          noun="medication"
          empty="No medications on this plan."
          items={formData.medications || []}
          onAdd={(item) => updateField('medications', [...(formData.medications || []), item])}
          onUpdate={(item) => updateField('medications', (formData.medications || []).map(x => x.id === item.id ? item : x))}
          onRemove={(rid) => updateField('medications', (formData.medications || []).filter(x => x.id !== rid))}
          note="Use Save changes to keep this on the plan."
          fields={[
            { key: 'name', label: 'Medication', required: true },
            { key: 'action', label: 'Action', type: 'select', required: true, options: ['Start', 'Continue', 'Change', 'Stop'] },
            { key: 'dose', label: 'Dose', required: true },
            { key: 'route', label: 'Route', type: 'select', required: true, options: ['Oral', 'Intravenous', 'Intramuscular', 'Subcutaneous', 'Inhaled', 'Topical', 'Other'] },
            { key: 'frequency', label: 'Frequency', required: true },
            { key: 'indication', label: 'Indication', required: true },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          summary={(x) => ({
            title: `${x.name} ${x.dose}`,
            meta: [x.route, x.frequency, `for ${x.indication}`],
            note: x.notes,
            badge: { label: x.action, tone: x.action === 'Stop' ? 'rose' : x.action === 'Change' ? 'amber' : 'green' },
          })}
        />
      </FormSection>}

      {activeTab === 'approvals' && <FormSection title="Reviews and Approvals" description="Each review keeps the reviewer, their decision and the date." columns={1}>
        <EntryList<PlanApproval>
          noun="review"
          empty="Not reviewed yet."
          items={formData.approvals || []}
          onAdd={(item) => setFormData(prev => ({
            ...prev,
            approvals: [...(prev.approvals || []), item],
            approvedBy: item.decision === 'Approved' ? item.reviewer : prev.approvedBy,
          }))}
          note="A typed name is a record only, not a verified electronic signature. Plan status is set on Plan Details."
          fields={[
            { key: 'reviewer', label: 'Reviewer name', required: true },
            { key: 'role', label: 'Reviewer role', type: 'select', required: true, options: ['Physician', 'Nurse practitioner', 'Clinical nurse specialist', 'Physician assistant', 'Other'] },
            { key: 'decision', label: 'Decision', type: 'select', required: true, options: ['Approved', 'Changes requested', 'Rejected'] },
            { key: 'date', label: 'Date of review', type: 'date', required: true },
            { key: 'comments', label: 'Comments', type: 'textarea', full: true, required: true, when: (d) => d.decision !== 'Approved' },
          ]}
          summary={(x) => ({
            title: x.reviewer,
            meta: [x.role, x.date],
            note: x.comments,
            badge: { label: x.decision, tone: x.decision === 'Approved' ? 'green' : x.decision === 'Rejected' ? 'rose' : 'amber' },
          })}
        />
      </FormSection>}
    </EditPage>
  );
}
