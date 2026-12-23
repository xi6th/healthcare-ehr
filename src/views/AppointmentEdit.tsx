import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { appointments, patients, staffMembers } from '@/data/mock';
import { Appointment, type VisitEvent } from '@/data/mock';

const DEFAULT_APPOINTMENT: Appointment = {
  id: '',
  patientId: '',
  patientName: '',
  doctorId: '',
  doctorName: '',
  date: new Date().toISOString().split('T')[0],
  time: '09:00',
  duration: 30,
  type: 'Initial Consult',
  specialty: 'General',
  status: 'Scheduled'
};
import { EditPage } from '@/components/ui/EditPage';
import { FormSection, Placeholder } from '@/components/ui/FormSection';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { EntryList } from '@/components/ui/EntryList';

export function AppointmentEdit() {
  const params = useParams();
  const id = params.id as string;
  const { appointments: contextAppointments, addAppointment, updateAppointment } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingAppointment = contextAppointments.find(a => a.id === id);

  const [activeTab, setActiveTab] = useState('details');
  const [formData, setFormData] = useState<Appointment>(
    isCreateMode ? DEFAULT_APPOINTMENT : (existingAppointment || contextAppointments[0])
  );
  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);

  const handleSave = () => {
    if (isCreateMode) {
      const newAppointment: Appointment = {
        ...formData,
        id: Date.now().toString(),
        doctorName: staffMembers.find(s => s.id === formData.doctorId)?.name || 'Dr. Smith'
      };
      addAppointment(newAppointment);
    } else {
      updateAppointment(formData);
    }
  };
  
  const others = contextAppointments.filter(a => a.patientId === formData.patientId && a.id !== formData.id);

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'patient', label: 'Patient Info' },
    { id: 'notes', label: 'Notes' },
    { id: 'history', label: 'History' },
  ];
  
  return (
    <EditPage
      backLabel="Appointments"
      backHref="/appointments"
      redirectTo="/appointments"
      noun="appointment"
      createLabel="Schedule"
      title={isCreateMode ? 'New Appointment' : 'Edit Appointment'}
      subtitle={isCreateMode ? 'Schedule a new appointment' : `ID: #${formData.id} • ${formData.status}`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'details' && <>
        <FormSection title="Schedule">
          <Field label="Date" required>
            <Input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} aria-label="Date" />
          </Field>
          <Field label="Time" required>
            <Input type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} aria-label="Time" />
          </Field>
          <Field label="Duration (min)" required>
            <Input type="number" value={formData.duration} onChange={e => setFormData({...formData, duration: Number(e.target.value)})} aria-label="Duration (min)" />
          </Field>
          <Field label="Status" required>
            <Select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as Appointment['status']})} aria-label="Status">
              <option>Scheduled</option>
              <option>Completed</option>
              <option>Cancelled</option>
              <option>Pending Approval</option>
            </Select>
          </Field>
        </FormSection>
        <FormSection title="Appointment Info">
          <Field label="Type" required>
            <Select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} aria-label="Type">
              <option>Follow-up</option>
              <option>Initial Consult</option>
              <option>Check-up</option>
              <option>Emergency Review</option>
            </Select>
          </Field>
          <Field label="Specialty" required>
            <Input type="text" value={formData.specialty} onChange={e => setFormData({...formData, specialty: e.target.value})} aria-label="Specialty" />
          </Field>
          <Field label="Provider" required>
            <Select value={formData.doctorId} onChange={e => setFormData({...formData, doctorId: e.target.value})} aria-label="Provider">
              {staffMembers.filter(s => s.role === 'Doctor').map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
            </Select>
          </Field>
        </FormSection>
      </>}

      {activeTab === 'patient' && <FormSection title="Patient Details">
        <Field label="Patient" required>
          <Select value={formData.patientId} onChange={e => {
            const patient = patients.find(p => p.id === e.target.value);
            setFormData({...formData, patientId: e.target.value, patientName: patient?.name || ''});
          }} aria-label="Patient">
            <option value="">Select Patient...</option>
            {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
        </Field>
      </FormSection>}

      {activeTab === 'notes' && <FormSection title="Clinical Notes" columns={1}>
        <Textarea rows={6} placeholder="Add appointment notes here..." aria-label="Clinical notes" />
      </FormSection>}

      {activeTab === 'history' && <>
        <FormSection title="Visit Log" description="What happened with this appointment." columns={1}>
          <EntryList<VisitEvent>
            noun="event"
            empty="Nothing recorded for this appointment."
            items={formData.events || []}
            onAdd={(item) => setFormData(prev => ({ ...prev, events: [...(prev.events || []), item] }))}
            note="Use Save changes to keep this. The appointment status is set on Details."
            fields={[
              { key: 'status', label: 'What happened', type: 'select', required: true, options: ['Booked', 'Arrived', 'Fulfilled', 'No-show', 'Cancelled', 'Rescheduled'] },
              { key: 'date', label: 'When', type: 'datetime-local', required: true },
              { key: 'reason', label: 'Reason', required: true, full: true, when: (d) => ['No-show', 'Cancelled', 'Rescheduled'].includes(d.status) },
              { key: 'notes', label: 'Notes', type: 'textarea', full: true },
            ]}
            summary={(x) => ({
              title: x.status,
              meta: [x.date.replace('T', ' '), x.reason],
              note: x.notes,
            })}
          />
        </FormSection>
        <FormSection title="Other Appointments for This Patient" columns={1}>
          {others.length === 0 ? <Placeholder>No other appointments for this patient.</Placeholder> : <ul className="divide-y divide-line rounded-xl border border-line">
            {others.map(o => <li key={o.id} className="flex flex-wrap justify-between gap-2 px-4 py-3 text-[13.5px]">
              <span className="font-semibold">{o.date} at {o.time}</span>
              <span className="text-fg-muted">{o.type} · {o.doctorName} · {o.status}</span>
            </li>)}
          </ul>}
        </FormSection>
      </>}
    </EditPage>
  );
}
