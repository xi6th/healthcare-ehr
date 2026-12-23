import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Plus, Trash2 } from 'lucide-react';
import { patients, staffMembers, type Patient, type Medication, type Allergy, type ConsultantNote, type HistoryEntry, type LabResult, type DialysisSession, type TransplantRecord } from '@/data/mock';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMonitoring } from '@/contexts/MonitoringContext';

const DEFAULT_NEW_PATIENT: Patient = {
  id: '',
  name: '',
  mrn: '',
  age: 0,
  gender: 'Male',
  dob: '',
  bloodType: '',
  contact: '',
  address: '',
  condition: '',
  department: 'General',
  status: 'Stable',
  admissionStatus: 'Outpatient',
  isMonitored: false,
  trend: 'stable',
  admissionDate: new Date().toISOString().split('T')[0],
  attendingPhysician: '',
  photoUrl: 'https://i.pravatar.cc/150?img=68',
  roomNumber: '',
  medicalHistory: [],
  medications: [],
  allergies: [],
  labResults: [],
  consultantNotes: [],
  treatmentPlans: [],
  careTeam: [],
  insurance: {
    provider: '',
    policyNumber: '',
    groupNumber: '',
    planType: '',
    status: 'Active'
  },
  vitals: {
    hr: 72,
    spo2: 98,
    temp: 37.0,
    rr: 16,
    bp: '120/80',
    lastUpdated: 'Live'
  }
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection, Placeholder } from '@/components/ui/FormSection';
import { Field, Input, Select, Textarea, Toggle, ChoiceChips } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/parts';
import { Avatar } from '@/components/ui/Avatar';
import { EntryList } from '@/components/ui/EntryList';
import { useToast } from '@/components/ui/toast';
import { ANTIGENS, BLOOD_TYPES, RARE_PHENOTYPES } from '@/lib/bloodMatch';

const isLiving = (d: Record<string, string>) => d.donorType.startsWith('Living');
const withoutDeceasedName = (t: TransplantRecord): TransplantRecord =>
  t.donorType.startsWith('Living') ? t : { ...t, donorName: '', relationship: '' };

export function PatientEdit() {
  const params = useParams();
  const id = params.id as string;
  const {
    patients: globalPatients,
    updatePatient,
    addPatient,
    labResults,
    addLabResult,
    updateLabResult
  } = useMonitoring();
  const toast = useToast();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';

  // Find patient from global context or use default for new
  const existingPatient = globalPatients.find(p => p.id === id);
  const patient = isCreateMode ? DEFAULT_NEW_PATIENT : (existingPatient || patients[0]);

  const [activeTab, setActiveTab] = useState('demographics');
  const [formData, setFormData] = useState(patient);
  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);

  const handleSave = () => {
    if (isCreateMode) {
      // Generate new ID and MRN for new patient
      const newPatient = {
        ...formData,
        id: Date.now().toString(),
        mrn: `MRN-${Date.now().toString().slice(-6)}`,
        photoUrl: formData.photoUrl || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
      };
      addPatient(newPatient);
    } else {
      updatePatient(formData);
    }
  };

  // Add, edit and remove for the lists that are saved with the patient.
  function listProps<K extends 'medications' | 'allergies' | 'consultantNotes' | 'dialysis' | 'transplants'>(key: K) {
    type Item = NonNullable<Patient[K]>[number];
    const change = (next: (list: Item[]) => Item[]) =>
      setFormData(prev => ({ ...prev, [key]: next((prev[key] || []) as Item[]) }));
    return {
      onAdd: (item: Item) => change(list => [...list, item]),
      onUpdate: (item: Item) => change(list => list.map(i => i.id === item.id ? item : i)),
      onRemove: (rid: string) => change(list => list.filter(i => i.id !== rid)),
    };
  }

  // Older records only have condition names; show those as entries too.
  const history: HistoryEntry[] = formData.history ?? (formData.medicalHistory || []).map((condition, i) => ({
    id: `h${i}`, category: 'Medical', condition, clinicalStatus: 'Unknown',
  }));
  const setHistory = (next: HistoryEntry[]) =>
    setFormData(prev => ({ ...prev, history: next, medicalHistory: next.map(h => h.condition) }));

  const tabs = [
    { id: 'demographics', label: 'Demographics' },
    { id: 'admission', label: 'Admission' },
    { id: 'care-team', label: 'Care Team' },
    { id: 'history', label: 'Medical History' },
    { id: 'medications', label: 'Medications' },
    { id: 'allergies', label: 'Allergies' },
    { id: 'vitals', label: 'Vitals History' },
    { id: 'labs', label: 'Lab Results' },
    { id: 'dialysis', label: 'Dialysis' },
    { id: 'transplants', label: 'Transplants' },
    { id: 'notes', label: 'Consultant Notes' },
  ];

  return (
    <EditPage
      backLabel="Patients"
      backHref="/patients"
      redirectTo="/patients"
      noun="patient"
      leading={<Avatar name={isCreateMode ? 'New Patient' : patient.name} size={56} />}
      title={isCreateMode ? 'New Patient' : patient.name}
      badge={!isCreateMode && <Badge tone={patient.status === 'Critical' ? 'rose' : patient.status === 'Monitoring' ? 'amber' : 'green'} dot>{patient.status}</Badge>}
      subtitle={isCreateMode ? 'Create a new patient record' : `MRN: ${patient.mrn} • ${patient.age} yrs • ${patient.gender}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'demographics' && <>
        <FormSection title="Blood" description="Used to search the donor register. Confirm with the laboratory before recording." columns={2}>
          <Field label="Blood type">
            <Select aria-label="Blood type" value={formData.bloodType} onChange={(e) => setFormData(prev => ({ ...prev, bloodType: e.target.value }))}>
              <option value="">Not typed</option>
              {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </Field>
          <Field label="Rare phenotype">
            <Select aria-label="Rare phenotype" value={formData.rarePhenotype ?? ''} onChange={(e) => setFormData(prev => ({ ...prev, rarePhenotype: e.target.value }))}>
              <option value="">None recorded</option>
              {RARE_PHENOTYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </Field>
          <Field label="Needs antigen-negative blood" hint="Antigens to avoid, usually because of an antibody" span="full">
            <ChoiceChips multiple options={ANTIGENS} value={formData.antigenNegative ?? []} onChange={(v) => setFormData(prev => ({ ...prev, antigenNegative: v }))} />
          </Field>
        </FormSection>
        <FormSection title="Personal Information">
          <Field label="Full Name" required>
            <Input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Enter full name" aria-label="Full Name" />
          </Field>
          <Field label="MRN">
            <Input type="text" value={formData.mrn} disabled aria-label="MRN" />
          </Field>
          <Field label="Date of Birth" required>
            <Input type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} aria-label="Date of Birth" />
          </Field>
          <Field label="Gender" required>
            <Select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} aria-label="Gender">
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </Select>
          </Field>
        </FormSection>
        <FormSection title="Contact & Address" columns={1}>
          <Field label="Phone Number" required>
            <Input type="tel" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} placeholder="(555) 000-0000" aria-label="Phone Number" />
          </Field>
          <Field label="Address" required>
            <Textarea value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} rows={3} placeholder="Enter full address" aria-label="Address" />
          </Field>
        </FormSection>
      </>}

      {activeTab === 'admission' && <FormSection title="Admission Details">
          <Field label="Admission Status" required>
            <Select value={formData.admissionStatus} onChange={(e) => setFormData({ ...formData, admissionStatus: e.target.value as any })} aria-label="Admission Status">
              <option>Hospitalized</option>
              <option>Outpatient</option>
              <option>ICU</option>
              <option>Discharged</option>
            </Select>
          </Field>
          <Field label="Department" required>
            <Select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} aria-label="Department">
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Oncology</option>
              <option>Pediatrics</option>
              <option>Emergency</option>
              <option>General</option>
            </Select>
          </Field>
          <Field label="Room / Bed">
            <Input type="text" value={formData.roomNumber} onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })} placeholder="e.g. 304-A" aria-label="Room / Bed" />
          </Field>
          <Field label="Admission Date" required>
            <Input type="date" value={formData.admissionDate} onChange={(e) => setFormData({ ...formData, admissionDate: e.target.value })} aria-label="Admission Date" />
          </Field>
        <div className="col-span-full flex items-center justify-between gap-4 rounded-xl border border-line bg-surface-2 p-4">
          <div>
            <h4 className="text-[14px] font-semibold">Live Monitoring</h4>
            <p className="text-[13px] text-fg-muted">Enable real-time vitals tracking for this patient</p>
          </div>
          <Toggle label="Live Monitoring" checked={!!formData.isMonitored} onChange={(v) => setFormData({ ...formData, isMonitored: v })} />
        </div>
      </FormSection>}

      {activeTab === 'care-team' && <FormSection title="Assigned Care Team" columns={1}>
        <div className="flex justify-end">
          <Button variant="secondary" size="sm" icon={<Plus size={14} />}>Assign Staff</Button>
        </div>
        {(formData.careTeam || []).map((member, idx) => <div key={idx} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4">
          <div className="flex items-center gap-3">
            <Avatar name={member.name} size={40} />
            <div>
              <p className="text-[14px] font-semibold">{member.name}</p>
              <p className="text-[13px] text-fg-muted">{member.role} • {member.specialty}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[12px] text-fg-subtle">Assigned: {member.assignedDate}</span>
            <Button variant="danger" size="sm" aria-label={`Remove ${member.name}`} icon={<Trash2 size={14} />} />
          </div>
        </div>)}

        {/* Quick Assign Form (Mock) */}
        <div className="rounded-xl border border-dashed border-line-2 bg-surface-2 p-4">
          <h4 className="mb-3 text-[13px] font-semibold">Assign New Member</h4>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <Select aria-label="Staff member">
                <option>Select Staff Member...</option>
                {staffMembers.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
              </Select>
            </div>
            <div className="sm:w-52">
              <Select aria-label="Care team role">
                <option>Attending Physician</option>
                <option>Primary Nurse</option>
                <option>Consultant</option>
                <option>Specialist</option>
              </Select>
            </div>
            <Button>Assign</Button>
          </div>
        </div>
      </FormSection>}

      {activeTab === 'medications' && <FormSection title="Current Medications" description="Reconcile each medication: what it is, how it is taken and why." columns={1}>
        <EntryList<Medication>
          noun="medication"
          empty="No medications recorded."
          items={formData.medications || []}
          {...listProps('medications')}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'name', label: 'Medication', required: true },
            { key: 'dosage', label: 'Dose', required: true, placeholder: 'e.g. 10 mg' },
            { key: 'route', label: 'Route', type: 'select', required: true, options: ['Oral', 'Intravenous', 'Intramuscular', 'Subcutaneous', 'Inhaled', 'Topical', 'Other'] },
            { key: 'frequency', label: 'Frequency', required: true, placeholder: 'e.g. Twice daily' },
            { key: 'indication', label: 'Indication' },
            { key: 'prescribedBy', label: 'Prescriber' },
            { key: 'startDate', label: 'Start date', type: 'date' },
            { key: 'status', label: 'Status', type: 'select', required: true, initial: 'Active', options: ['Active', 'Discontinued', 'Completed'] },
          ]}
          summary={(m) => ({
            title: `${m.name} ${m.dosage}`,
            meta: [m.route, m.frequency, m.indication && `for ${m.indication}`, m.prescribedBy, m.startDate && `from ${m.startDate}`],
            badge: { label: m.status, tone: m.status === 'Active' ? 'green' : 'neutral' },
          })}
        />
      </FormSection>}

      {activeTab === 'vitals' && !isCreateMode && <FormSection title="Vitals Trends (Last 24h)" columns={1}>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[{
                time: '00:00',
                hr: 72,
                spo2: 98
              }, {
                time: '04:00',
                hr: 68,
                spo2: 99
              }, {
                time: '08:00',
                hr: 75,
                spo2: 97
              }, {
                time: '12:00',
                hr: 82,
                spo2: 98
              }, {
                time: '16:00',
                hr: 78,
                spo2: 96
              }, {
                time: '20:00',
                hr: 74,
                spo2: 98
              }]}>
                    <defs>
                      <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgb(var(--c-line))" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{
                  fill: '#94a3b8'
                }} />
                    <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#94a3b8'
                }} />
                    <Tooltip contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }} />
                    <Area type="monotone" dataKey="hr" stroke="#f43f5e" fillOpacity={1} fill="url(#colorHr)" name="Heart Rate" />
                    <Area type="monotone" dataKey="spo2" stroke="#06b6d4" fillOpacity={0} strokeWidth={2} name="SpO2" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
      </FormSection>}

      {activeTab === 'vitals' && isCreateMode && <FormSection title="Initial Vitals" description="Recorded with the new patient." columns={3}>
        {([
          ['hr', 'Heart rate (bpm)', 'number'],
          ['bp', 'Blood pressure (mmHg)', 'text'],
          ['temp', 'Temperature', 'number'],
          ['spo2', 'SpO2 (%)', 'number'],
          ['rr', 'Respiratory rate (/min)', 'number'],
        ] as const).map(([key, label, type]) => <Field key={key} label={label}>
          <Input
            aria-label={label}
            type={type}
            step={key === 'temp' ? 0.1 : 1}
            value={formData.vitals[key]}
            onChange={(e) => setFormData(prev => ({ ...prev, vitals: { ...prev.vitals, [key]: type === 'number' ? Number(e.target.value) : e.target.value } }))}
          />
        </Field>)}
      </FormSection>}

      {activeTab === 'history' && <FormSection title="Medical History" description="Past medical, surgical, family and social history." columns={1}>
        <EntryList<HistoryEntry>
          noun="history entry"
          empty="No history recorded."
          items={history}
          onAdd={(item) => setHistory([...history, item])}
          onUpdate={(item) => setHistory(history.map(h => h.id === item.id ? item : h))}
          onRemove={(rid) => setHistory(history.filter(h => h.id !== rid))}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'category', label: 'Category', type: 'select', required: true, initial: 'Medical', options: ['Medical', 'Surgical', 'Family', 'Social'] },
            { key: 'condition', label: 'Condition, procedure or habit', required: true },
            { key: 'relation', label: 'Relative', type: 'select', options: ['Mother', 'Father', 'Sibling', 'Child', 'Grandparent', 'Other'], when: (d) => d.category === 'Family' },
            { key: 'clinicalStatus', label: 'Clinical status', type: 'select', required: true, initial: 'Active', options: ['Active', 'Recurrence', 'Relapse', 'Inactive', 'Remission', 'Resolved', 'Unknown'] },
            { key: 'onset', label: 'Onset or date', type: 'date' },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          summary={(h) => ({
            title: h.condition,
            meta: [h.category, h.category === 'Family' && h.relation, h.onset],
            note: h.notes,
            badge: { label: h.clinicalStatus, tone: h.clinicalStatus === 'Active' ? 'amber' : 'neutral' },
          })}
        />
      </FormSection>}

      {activeTab === 'allergies' && <FormSection title="Allergies and Intolerances" description="Criticality is the potential for harm; severity describes the reaction that happened." columns={1}>
        <EntryList<Allergy>
          noun="allergy"
          empty="Nothing recorded. An empty list does not confirm the patient has no allergies."
          items={formData.allergies || []}
          {...listProps('allergies')}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'allergen', label: 'Substance', required: true },
            { key: 'category', label: 'Category', type: 'select', options: ['Medication', 'Food', 'Environment', 'Biologic'] },
            { key: 'type', label: 'Type', type: 'select', options: ['Allergy', 'Intolerance'], hint: 'Leave blank if unclear' },
            { key: 'reaction', label: 'Reaction', required: true, placeholder: 'e.g. Hives, anaphylaxis' },
            { key: 'severity', label: 'Reaction severity', type: 'select', required: true, options: ['Mild', 'Moderate', 'Severe'] },
            { key: 'criticality', label: 'Criticality', type: 'select', options: ['Low', 'High', 'Unable to assess'] },
            { key: 'verification', label: 'Verification', type: 'select', required: true, initial: 'Unconfirmed', options: ['Unconfirmed', 'Confirmed', 'Refuted'] },
            { key: 'clinicalStatus', label: 'Clinical status', type: 'select', required: true, initial: 'Active', options: ['Active', 'Inactive', 'Resolved'] },
            { key: 'onset', label: 'First noticed', type: 'date' },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          summary={(a) => ({
            title: a.allergen,
            meta: [a.reaction, a.category, a.criticality && `Criticality: ${a.criticality}`, a.verification, a.clinicalStatus],
            note: a.notes,
            badge: { label: a.severity, tone: a.severity === 'Severe' ? 'rose' : a.severity === 'Moderate' ? 'amber' : 'neutral' },
          })}
        />
      </FormSection>}

      {activeTab === 'labs' && <FormSection title="Lab Results" description="Results filed for this patient. New results are saved straight away." columns={1}>
        {isCreateMode ? <Placeholder>Create the patient first, then add lab results.</Placeholder> : <EntryList<LabResult>
          noun="lab result"
          empty="No lab results for this patient."
          items={labResults.filter(l => l.patientId === formData.id)}
          onAdd={(item) => {
            addLabResult({ ...item, patientId: formData.id });
            toast('Lab result saved');
          }}
          onUpdate={(item) => {
            updateLabResult(item);
            toast('Lab result updated');
          }}
          note="Saved immediately, separately from the patient record."
          fields={[
            { key: 'testName', label: 'Test', required: true },
            { key: 'specimen', label: 'Specimen source', type: 'select', options: ['Blood', 'Urine', 'Swab', 'Stool', 'Tissue', 'CSF', 'Other'] },
            { key: 'collectedAt', label: 'Collected', type: 'datetime-local' },
            { key: 'date', label: 'Report date', type: 'date', required: true },
            { key: 'value', label: 'Result' },
            { key: 'unit', label: 'Units' },
            { key: 'range', label: 'Reference interval' },
            { key: 'flag', label: 'Flag', type: 'select', options: ['Normal', 'Low', 'High', 'Abnormal', 'Critical'] },
            { key: 'status', label: 'Status', type: 'select', required: true, initial: 'Pending', options: ['Pending', 'Completed', 'Reviewed'] },
            { key: 'orderedBy', label: 'Ordered by', required: true },
            { key: 'doctorNotes', label: 'Comments', type: 'textarea', full: true },
          ]}
          summary={(l) => ({
            title: l.testName,
            meta: [l.date, [l.value, l.unit].filter(Boolean).join(' '), l.range && `Ref ${l.range}`, l.orderedBy],
            note: l.doctorNotes,
            badge: l.flag && l.flag !== 'Normal' ? { label: l.flag, tone: l.flag === 'Critical' ? 'rose' : 'amber' } : { label: l.status, tone: l.status === 'Pending' ? 'amber' : 'green' },
          })}
        />}
      </FormSection>}

      {activeTab === 'notes' && <FormSection title="Consultant Notes" description="Reason, findings, impression and recommendations for each consult." columns={1}>
        <EntryList<ConsultantNote>
          noun="consultant note"
          empty="No consultant notes."
          items={formData.consultantNotes || []}
          {...listProps('consultantNotes')}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'consultantName', label: 'Consultant', required: true },
            { key: 'specialty', label: 'Specialty', required: true },
            { key: 'date', label: 'Date', type: 'date', required: true },
            { key: 'type', label: 'Note type', type: 'select', required: true, initial: 'Consult', options: ['Consult', 'Progress Note', 'Discharge Summary'] },
            { key: 'reason', label: 'Reason for consult', full: true },
            { key: 'note', label: 'Findings', type: 'textarea', required: true, full: true },
            { key: 'impression', label: 'Impression', type: 'textarea', full: true, hint: 'Answer the consult question directly' },
            { key: 'recommendation', label: 'Recommendations', type: 'textarea', required: true, full: true },
            { key: 'communicatedTo', label: 'Communicated to' },
            { key: 'followUp', label: 'Follow-up plan' },
          ]}
          summary={(n) => ({
            title: `${n.consultantName}, ${n.specialty}`,
            meta: [n.date, n.reason, n.followUp && `Follow-up: ${n.followUp}`],
            note: [n.impression || n.note, n.recommendation && `Recommendations: ${n.recommendation}`].filter(Boolean).join('\n'),
            badge: { label: n.type, tone: 'sky' },
          })}
        />
      </FormSection>}

      {activeTab === 'dialysis' && <FormSection title="Dialysis History" description="One entry per treatment. Weights in kg, fluid removed in litres." columns={1}>
        <EntryList<DialysisSession>
          noun="session"
          empty="No dialysis recorded."
          items={[...(formData.dialysis || [])].sort((a, b) => b.date.localeCompare(a.date))}
          {...listProps('dialysis')}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'date', label: 'Date', type: 'date', required: true },
            { key: 'modality', label: 'Modality', type: 'select', required: true, options: ['Haemodialysis', 'Haemodiafiltration', 'Peritoneal dialysis', 'Home haemodialysis'] },
            { key: 'access', label: 'Access', type: 'select', required: true, options: ['AV fistula', 'AV graft', 'Tunnelled catheter', 'Non-tunnelled catheter', 'PD catheter'] },
            { key: 'centre', label: 'Centre' },
            { key: 'minutes', label: 'Duration (minutes)', type: 'number', min: 1, max: 1440 },
            { key: 'dryWeight', label: 'Dry weight (kg)', type: 'number', min: 1, max: 400, step: 0.1 },
            { key: 'preWeight', label: 'Weight before (kg)', type: 'number', min: 1, max: 400, step: 0.1 },
            { key: 'postWeight', label: 'Weight after (kg)', type: 'number', min: 1, max: 400, step: 0.1 },
            { key: 'preBp', label: 'BP before', placeholder: '140/90' },
            { key: 'postBp', label: 'BP after', placeholder: '130/80' },
            { key: 'ufVolume', label: 'Fluid removed (L)', type: 'number', min: 0, max: 30, step: 0.1 },
            { key: 'ktv', label: 'Kt/V', type: 'number', min: 0, max: 5, step: 0.01, hint: 'Usual haemodialysis target is at least 1.2' },
            { key: 'complications', label: 'Complications', full: true },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          summary={(d) => ({
            title: `${d.date}, ${d.modality}`,
            meta: [d.access, d.centre, d.preWeight && d.postWeight && `${d.preWeight} → ${d.postWeight} kg`, d.ufVolume && `UF ${d.ufVolume} L`, d.ktv && `Kt/V ${d.ktv}`, d.preBp && `BP ${d.preBp} → ${d.postBp || '?'}`],
            note: [d.complications && `Complications: ${d.complications}`, d.notes].filter(Boolean).join('\n'),
            badge: d.complications ? { label: 'Complication', tone: 'amber' } : undefined,
          })}
        />
      </FormSection>}

      {activeTab === 'transplants' && <FormSection title="Transplant History" description="Donor details are sensitive. A deceased donor is recorded by identifier only, never by name." columns={1}>
        <EntryList<TransplantRecord>
          noun="transplant"
          empty="No transplants recorded."
          items={formData.transplants || []}
          {...listProps('transplants')}
          note="Use Save changes to keep this on the record."
          fields={[
            { key: 'date', label: 'Transplant date', type: 'date', required: true },
            { key: 'organ', label: 'Organ or tissue', type: 'select', required: true, options: ['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas', 'Intestine', 'Bone marrow or stem cells', 'Cornea'] },
            { key: 'centre', label: 'Transplant centre', required: true },
            { key: 'donorType', label: 'Donor type', type: 'select', required: true, options: ['Living, related', 'Living, unrelated', 'Deceased, brain death', 'Deceased, circulatory death'] },
            { key: 'donorId', label: 'Donor identifier', required: true, hint: 'Registry or programme ID' },
            { key: 'donorName', label: 'Donor name', when: isLiving },
            { key: 'relationship', label: 'Relationship to patient', required: true, when: isLiving },
            { key: 'donorAge', label: 'Donor age', type: 'number', min: 0, max: 100 },
            { key: 'donorSex', label: 'Donor sex', type: 'select', options: ['Female', 'Male', 'Unknown'] },
            { key: 'donorBloodType', label: 'Donor blood type', type: 'select', required: true, options: [...BLOOD_TYPES, 'Unknown'] },
            { key: 'hlaMismatch', label: 'HLA mismatches (0–6)', type: 'number', min: 0, max: 6 },
            { key: 'crossmatch', label: 'Crossmatch', type: 'select', options: ['Negative', 'Positive', 'Not done'] },
            { key: 'donorCmv', label: 'Donor CMV', type: 'select', options: ['Positive', 'Negative', 'Unknown'] },
            { key: 'recipientCmv', label: 'Patient CMV', type: 'select', options: ['Positive', 'Negative', 'Unknown'] },
            { key: 'graftStatus', label: 'Graft status', type: 'select', required: true, options: ['Functioning', 'Delayed function', 'Rejection', 'Failed'] },
            { key: 'graftEndDate', label: 'Graft failed on', type: 'date', required: true, when: (d) => d.graftStatus === 'Failed' },
            { key: 'immunosuppression', label: 'Immunosuppression', type: 'textarea', full: true },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          // A deceased donor's name is never stored, even if typed before the type was changed.
          onAdd={(t) => listProps('transplants').onAdd(withoutDeceasedName(t))}
          onUpdate={(t) => listProps('transplants').onUpdate(withoutDeceasedName(t))}
          summary={(t) => ({
            title: `${t.organ}, ${t.date}`,
            meta: [t.centre, t.donorType, t.donorName, t.relationship, `Donor ${t.donorId}`, `Donor blood ${t.donorBloodType}`, t.hlaMismatch && `${t.hlaMismatch} HLA mismatches`, t.crossmatch && `Crossmatch ${t.crossmatch.toLowerCase()}`],
            note: [t.immunosuppression && `Immunosuppression: ${t.immunosuppression}`, t.notes].filter(Boolean).join('\n'),
            badge: { label: t.graftStatus, tone: t.graftStatus === 'Functioning' ? 'green' : t.graftStatus === 'Failed' ? 'rose' : 'amber' },
          })}
        />
      </FormSection>}
    </EditPage>
  );
}
