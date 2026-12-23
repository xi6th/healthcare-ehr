import { Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const ADMISSION_TONE = { Hospitalized: 'green', Outpatient: 'sky', ICU: 'rose', Discharged: 'neutral' } as const;
const STATUS_TONE = { Critical: 'rose', Monitoring: 'amber', Stable: 'green' } as const;

export function Patients() {
  const { patients, addToMonitoring, removeFromMonitoring, addPatient, deletePatient } = useMonitoring();
  type Row = (typeof patients)[number];

  return (
    <ListScreen<Row>
      title="Patient Records"
      description="Manage patient data, admissions, and monitoring status"
      items={patients}
      noun="patient"
      tabs={{
        allLabel: 'All patients',
        of: p => p.admissionStatus,
        options: ['Hospitalized', 'Outpatient', 'ICU', 'Discharged'].map(s => ({ id: s, label: s })),
      }}
      fields={[
        { id: 'admission', label: 'Admission', get: p => p.admissionStatus },
        { id: 'status', label: 'Status', get: p => p.status },
        { id: 'department', label: 'Department', get: p => p.department },
      ]}
      searchText={p => `${p.name} ${p.mrn}`}
      searchPlaceholder="Search patients..."
      create={{ label: 'Add Patient', icon: <Plus size={16} />, path: '/patients/new' }}
      editPath={id => `/patients/${id}/edit`}
      csv={{
        filename: 'patients.csv',
        header: ['Name', 'MRN', 'Status', 'Department', 'Admission Status'],
        row: p => [p.name, p.mrn, p.status, p.department, p.admissionStatus],
      }}
      onDelete={deletePatient}
      onRestore={addPatient}
      defaultSort={{ id: 'name', dir: 'asc' }}
      columns={[
        {
          id: 'name',
          header: 'Patient',
          sortValue: p => p.name.toLowerCase(),
          cell: p => (
            <div className="flex items-center gap-3">
              <img src={p.photoUrl} alt={p.name} className="h-9 w-9 shrink-0 rounded-full border border-line object-cover" />
              <div className="min-w-0">
                <div className="truncate font-semibold">{p.name}</div>
                <div className="truncate font-mono text-[12px] text-fg-subtle">{p.mrn}</div>
              </div>
            </div>
          ),
        },
        {
          id: 'admission',
          header: 'Admission',
          sortValue: p => p.admissionStatus,
          cell: p => <Badge tone={ADMISSION_TONE[p.admissionStatus]}>{p.admissionStatus}</Badge>,
        },
        {
          id: 'admitted',
          header: 'Admitted',
          sortValue: p => new Date(p.admissionDate).getTime() || 0,
          cell: p => <span className="whitespace-nowrap text-fg-muted">{p.admissionDate}</span>,
          hideBelow: 'lg',
        },
        { id: 'status', header: 'Status', sortValue: p => p.status, cell: p => <Badge tone={STATUS_TONE[p.status]} dot>{p.status}</Badge> },
        { id: 'department', header: 'Department', sortValue: p => p.department, cell: p => <span className="text-fg-muted">{p.department}</span>, hideBelow: 'md' },
        {
          id: 'monitoring',
          header: 'Monitoring',
          cell: p => (
            <div className="flex items-center gap-2">
              <button
                role="switch"
                aria-checked={p.isMonitored}
                aria-label={`Monitor ${p.name}`}
                onClick={e => {
                  e.stopPropagation();
                  (p.isMonitored ? removeFromMonitoring : addToMonitoring)(p.id);
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ${p.isMonitored ? 'bg-forest' : 'bg-surface-3'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-surface transition-transform ${p.isMonitored ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <span className="text-[12px] text-fg-muted">{p.isMonitored ? 'Active' : 'Off'}</span>
            </div>
          ),
        },
      ]}
    />
  );
}
