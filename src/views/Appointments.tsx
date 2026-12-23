import { Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const TONE = { Scheduled: 'green', 'Pending Approval': 'amber', Completed: 'neutral', Cancelled: 'rose' } as const;

export function Appointments() {
  const { appointments, addAppointment, deleteAppointment } = useMonitoring();
  type Row = (typeof appointments)[number];

  return (
    <ListScreen<Row>
      title="Appointments"
      description="Schedule and manage patient consultations"
      items={appointments}
      noun="appointment"
      tabs={{
        allLabel: 'All appointments',
        of: a => a.status,
        options: ['Scheduled', 'Pending Approval', 'Completed', 'Cancelled'].map(s => ({ id: s, label: s })),
      }}
      fields={[
        { id: 'type', label: 'Type', get: a => a.type },
        { id: 'doctor', label: 'Doctor', get: a => a.doctorName },
        { id: 'specialty', label: 'Specialty', get: a => a.specialty },
      ]}
      searchText={a => `${a.patientName} ${a.doctorName} ${a.type}`}
      searchPlaceholder="Search patient, doctor or type"
      create={{ label: 'New Appointment', icon: <Plus size={16} />, path: '/appointments/new' }}
      editPath={id => `/appointments/${id}/edit`}
      csv={{
        filename: 'appointments.csv',
        header: ['Patient', 'Doctor', 'Date', 'Time', 'Type', 'Status'],
        row: a => [a.patientName, a.doctorName, a.date, a.time, a.type, a.status],
      }}
      onDelete={deleteAppointment}
      onRestore={addAppointment}
      columns={[
        { id: 'patient', header: 'Patient', sortValue: a => a.patientName.toLowerCase(), cell: a => <span className="font-semibold">{a.patientName}</span> },
        { id: 'date', header: 'Date', sortValue: a => a.date, cell: a => <span className="whitespace-nowrap">{a.date}</span> },
        {
          id: 'time',
          header: 'Time',
          cell: a => (
            <span className="whitespace-nowrap">
              {a.time} <span className="text-fg-subtle">({a.duration}m)</span>
            </span>
          ),
        },
        { id: 'doctor', header: 'Doctor', sortValue: a => a.doctorName, cell: a => <span className="text-fg-muted">{a.doctorName}</span>, hideBelow: 'md' },
        {
          id: 'type',
          header: 'Type',
          sortValue: a => a.type,
          hideBelow: 'lg',
          cell: a => (
            <div className="min-w-0">
              <div className="truncate">{a.type}</div>
              <div className="truncate text-[12px] text-fg-subtle">{a.specialty}</div>
            </div>
          ),
        },
        { id: 'status', header: 'Status', width: '224px', sortValue: a => a.status, cell: a => <Badge tone={TONE[a.status]} dot>{a.status}</Badge> },
      ]}
    />
  );
}
