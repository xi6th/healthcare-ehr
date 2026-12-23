import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Plus, Trash2 } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Staff, type ShiftEntry, type AssignmentEntry, type PerformanceReview } from '@/data/mock';

const DEFAULT_STAFF: Staff = {
  id: '',
  name: '',
  role: 'Doctor',
  department: '',
  email: '',
  phone: '',
  status: 'Active',
  avatar: 'https://i.pravatar.cc/150?img=33',
  credentials: [],
  specialty: '',
  joinedDate: new Date().toISOString().split('T')[0]
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection } from '@/components/ui/FormSection';
import { Field, Input, Select } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EntryList } from '@/components/ui/EntryList';

const RATINGS = ['Meets expectations', 'Needs improvement', 'Below expectations', 'Not assessed'];
const COMPETENCIES = [
  ['patientCare', 'Patient care'],
  ['knowledge', 'Medical knowledge'],
  ['practiceImprovement', 'Practice-based learning'],
  ['communication', 'Communication'],
  ['professionalism', 'Professionalism'],
  ['systemsPractice', 'Systems-based practice'],
] as const;

export function StaffEdit() {
  const params = useParams();
  const id = params.id as string;
  const { staffMembers, addStaff, updateStaff, patients } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingStaff = staffMembers.find(s => s.id === id);

  const [formData, setFormData] = useState<Staff>(
    isCreateMode ? DEFAULT_STAFF : (existingStaff || staffMembers[0])
  );

  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);
  const [activeTab, setActiveTab] = useState('profile');

  // Add, edit and remove for the lists saved with the staff record.
  function listProps<K extends 'shifts' | 'assignments' | 'reviews'>(key: K) {
    type Item = NonNullable<Staff[K]>[number];
    const change = (next: (list: Item[]) => Item[]) =>
      setFormData(prev => ({ ...prev, [key]: next((prev[key] || []) as Item[]) }));
    return {
      onAdd: (item: Item) => change(list => [...list, item]),
      onUpdate: (item: Item) => change(list => list.map(i => i.id === item.id ? item : i)),
      onRemove: (rid: string) => change(list => list.filter(i => i.id !== rid)),
    };
  }

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'credentials', label: 'Credentials' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'performance', label: 'Performance' },
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newStaff: Staff = {
        ...formData,
        id: Date.now().toString(),
        credentials: formData.credentials.filter(c => c.trim() !== '')
      };
      addStaff(newStaff);
    } else {
      updateStaff({
        ...formData,
        credentials: formData.credentials.filter(c => c.trim() !== '')
      });
    }
  };

  const updateField = (field: keyof Staff, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addCredential = () => {
    setFormData(prev => ({
      ...prev,
      credentials: [...prev.credentials, '']
    }));
  };

  const updateCredential = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      credentials: prev.credentials.map((c, i) => i === index ? value : c)
    }));
  };

  const removeCredential = (index: number) => {
    setFormData(prev => ({
      ...prev,
      credentials: prev.credentials.filter((_, i) => i !== index)
    }));
  };

  return (
    <EditPage
      backLabel="Staff"
      backHref="/staff"
      redirectTo="/staff"
      noun="staff member"
      createLabel="Add Staff"
      title={isCreateMode ? 'New Staff Member' : formData.name}
      subtitle={`${formData.role} • ${formData.department}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'profile' && (
        <>
          <FormSection title="Personal Information">
            <div className="col-span-full flex items-center gap-4">
              <img src={formData.avatar} alt={formData.name || 'Staff'} className="h-20 w-20 rounded-full border border-line object-cover" />
              <Button variant="secondary" size="sm">Change Photo</Button>
            </div>
          <Field label="Full Name">
            <Input type="text" value={formData.name} onChange={(e) => updateField('name', e.target.value)} placeholder="John Doe" aria-label="Full Name" />
          </Field>
          <Field label="Role">
            <Select value={formData.role} onChange={(e) => updateField('role', e.target.value)} aria-label="Role">
              <option>Doctor</option>
              <option>Nurse</option>
              <option>Admin</option>
              <option>Specialist</option>
              <option>Technician</option>
            </Select>
          </Field>
          <Field label="Department">
            <Input type="text" value={formData.department} onChange={(e) => updateField('department', e.target.value)} placeholder="Emergency" aria-label="Department" />
          </Field>
          <Field label="Status">
            <Select value={formData.status} onChange={(e) => updateField('status', e.target.value as Staff['status'])} aria-label="Status">
              <option>Active</option>
              <option>On Leave</option>
              <option>Inactive</option>
            </Select>
          </Field>
          <Field label="Specialty">
            <Input type="text" value={formData.specialty || ''} onChange={(e) => updateField('specialty', e.target.value)} placeholder="Cardiology" aria-label="Specialty" />
          </Field>
          <Field label="Joined Date">
            <Input type="date" value={formData.joinedDate} onChange={(e) => updateField('joinedDate', e.target.value)} aria-label="Joined Date" />
          </Field>
          </FormSection>
          <FormSection title="Contact Info">
          <Field label="Email">
            <Input type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="john.doe@hospital.com" aria-label="Email" />
          </Field>
          <Field label="Phone">
            <Input type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="+1 (555) 000-0000" aria-label="Phone" />
          </Field>
          </FormSection>
        </>
      )}

      {activeTab === 'credentials' && (
        <FormSection title="Licenses & Certifications" columns={1}>
          {formData.credentials.map((credential, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Input type="text" value={credential} onChange={(e) => updateCredential(idx, e.target.value)} placeholder={`Credential ${idx + 1}`} aria-label={`Credential ${idx + 1}`} />
              <Button variant="danger" onClick={() => removeCredential(idx)} aria-label={`Remove credential ${idx + 1}`} icon={<Trash2 size={15} />} />
            </div>
          ))}
          <div>
            <Button variant="secondary" size="sm" onClick={addCredential} icon={<Plus size={14} />}>Add Credential</Button>
          </div>
        </FormSection>
      )}

      {activeTab === 'schedule' && <FormSection title="Shift Schedule" description="Shifts and on-call cover. An end time earlier than the start runs past midnight." columns={1}>
        <EntryList<ShiftEntry>
          noun="shift"
          empty="No shifts scheduled."
          items={[...(formData.shifts || [])].sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`))}
          {...listProps('shifts')}
          note="Use Save changes to keep this on the staff record."
          fields={[
            { key: 'date', label: 'Date', type: 'date', required: true },
            { key: 'shiftType', label: 'Shift type', type: 'select', required: true, options: ['Day', 'Evening', 'Night', 'On-call'] },
            { key: 'start', label: 'Start', type: 'time', required: true },
            { key: 'end', label: 'End', type: 'time', required: true },
            { key: 'unit', label: 'Unit or location', required: true },
            { key: 'notes', label: 'Notes', full: true },
          ]}
          summary={(x) => {
            const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
            const hours = ((minutes(x.end) - minutes(x.start) + 1440) % 1440) / 60;
            return {
              title: `${x.date}, ${x.start} to ${x.end}`,
              meta: [x.unit, `${Number(hours.toFixed(1))} h`, x.notes],
              badge: { label: x.shiftType, tone: x.shiftType === 'On-call' ? 'amber' : 'sky' },
            };
          }}
        />
      </FormSection>}

      {activeTab === 'assignments' && <FormSection title="Patient Assignments" description="Who this person looks after, with an I-PASS handoff for each patient." columns={1}>
        <EntryList<AssignmentEntry>
          noun="assignment"
          empty="No patients assigned."
          items={formData.assignments || []}
          {...listProps('assignments')}
          note="Use Save changes to keep this on the staff record."
          fields={[
            { key: 'patientId', label: 'Patient', type: 'select', required: true, options: patients.map(p => ({ value: p.id, label: `${p.name} (${p.mrn})` })) },
            { key: 'role', label: 'Role for this patient', type: 'select', required: true, options: ['Attending', 'Primary nurse', 'Consultant', 'Resident', 'Care coordinator'] },
            { key: 'acuity', label: 'Acuity', type: 'select', required: true, options: ['Low', 'Moderate', 'High', 'Critical'] },
            { key: 'illnessSeverity', label: 'Illness severity (I-PASS)', type: 'select', required: true, options: ['Stable', 'Watcher', 'Unstable'] },
            { key: 'start', label: 'From', type: 'date', required: true },
            { key: 'end', label: 'Until', type: 'date' },
            { key: 'summary', label: 'Patient summary', type: 'textarea', required: true, full: true },
            { key: 'actions', label: 'Action list', type: 'textarea', full: true },
            { key: 'contingency', label: 'Situation awareness and contingency plans', type: 'textarea', full: true },
          ]}
          summary={(x) => {
            const p = patients.find(q => q.id === x.patientId);
            return {
              title: p ? `${p.name} (${p.mrn})` : 'Unknown patient',
              meta: [x.role, `Acuity: ${x.acuity}`, `from ${x.start}`, x.end && `until ${x.end}`],
              note: [x.summary, x.actions && `Actions: ${x.actions}`, x.contingency && `Contingency: ${x.contingency}`].filter(Boolean).join('\n'),
              badge: { label: x.illnessSeverity, tone: x.illnessSeverity === 'Unstable' ? 'rose' : x.illnessSeverity === 'Watcher' ? 'amber' : 'green' },
            };
          }}
        />
      </FormSection>}

      {activeTab === 'performance' && <FormSection title="Practice Evaluations" description="Periodic review across six common competencies. Use the measures your organisation has set." columns={1}>
        <EntryList<PerformanceReview>
          noun="evaluation"
          empty="No evaluations recorded."
          items={formData.reviews || []}
          {...listProps('reviews')}
          note="Use Save changes to keep this on the staff record."
          fields={[
            { key: 'periodStart', label: 'Period from', type: 'date', required: true },
            { key: 'periodEnd', label: 'Period to', type: 'date', required: true },
            { key: 'reviewer', label: 'Reviewer', required: true, full: true },
            ...COMPETENCIES.map(([key, label]) => ({ key, label, type: 'select' as const, required: true, options: RATINGS })),
            { key: 'outcome', label: 'Outcome', type: 'select', required: true, full: true, options: ['Continue current privileges', 'Focused review (FPPE)', 'Limit or suspend privileges'] },
            { key: 'comments', label: 'Comments', type: 'textarea', full: true },
          ]}
          summary={(x) => ({
            title: `${x.periodStart} to ${x.periodEnd}`,
            meta: [`Reviewed by ${x.reviewer}`, ...COMPETENCIES.map(([key, label]) => `${label}: ${x[key]}`)],
            note: x.comments,
            badge: { label: x.outcome, tone: x.outcome.startsWith('Continue') ? 'green' : x.outcome.startsWith('Focused') ? 'amber' : 'rose' },
          })}
        />
      </FormSection>}
    </EditPage>
  );
}
