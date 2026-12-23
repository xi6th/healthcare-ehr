import { Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const TONE = { Active: 'green', 'Pending Approval': 'amber', Draft: 'neutral', Completed: 'sky' } as const;

export function TreatmentPlans() {
  const { treatmentPlans, patients, addTreatmentPlan, deleteTreatmentPlan } = useMonitoring();

  const allPlans = treatmentPlans.map(tp => {
    const patient = patients.find(p => p.id === tp.patientId);
    return {
      ...tp,
      patientName: patient?.name ?? 'Unknown patient',
      mrn: patient?.mrn ?? '—'
    };
  });
  type Row = (typeof allPlans)[number];

  return (
    <ListScreen<Row>
      title="Treatment Plans"
      description="Manage care protocols and approvals"
      items={allPlans}
      noun="treatment plan"
      tabs={{
        allLabel: 'All plans',
        of: p => p.status,
        options: ['Active', 'Pending Approval', 'Draft', 'Completed'].map(s => ({ id: s, label: s })),
      }}
      fields={[{ id: 'createdBy', label: 'Created by', get: p => p.createdBy }]}
      searchText={p => `${p.patientName} ${p.mrn} ${p.diagnosis}`}
      searchPlaceholder="Search patient, MRN or diagnosis"
      create={{ label: 'Create New Plan', icon: <Plus size={16} />, path: '/treatment-plans/new' }}
      editPath={id => `/treatment-plans/${id}/edit`}
      csv={{
        filename: 'treatment-plans.csv',
        header: ['Patient', 'MRN', 'Diagnosis', 'Status', 'Created By', 'Created At'],
        row: p => [p.patientName, p.mrn, p.diagnosis, p.status, p.createdBy, p.createdAt],
      }}
      onDelete={deleteTreatmentPlan}
      // Drop the joined patient fields so only the stored record is restored.
      onRestore={({ patientName, mrn, ...plan }) => addTreatmentPlan(plan)}
      columns={[
        {
          id: 'patient',
          header: 'Patient',
          sortValue: p => p.patientName.toLowerCase(),
          cell: p => (
            <div className="min-w-0">
              <div className="truncate font-semibold">{p.patientName}</div>
              <div className="truncate text-[12px] text-fg-subtle">{p.mrn}</div>
            </div>
          ),
        },
        {
          id: 'diagnosis',
          header: 'Diagnosis',
          width: '30%',
          sortValue: p => p.diagnosis,
          cell: p => (
            <div className="min-w-0">
              <div className="truncate font-medium">{p.diagnosis}</div>
              <div className="truncate text-[12px] text-fg-subtle">{p.planDetails}</div>
            </div>
          ),
        },
        { id: 'status', header: 'Status', sortValue: p => p.status, cell: p => <Badge tone={TONE[p.status]} dot>{p.status}</Badge> },
        { id: 'createdBy', header: 'Created by', sortValue: p => p.createdBy, cell: p => <span className="text-fg-muted">{p.createdBy}</span>, hideBelow: 'lg' },
        { id: 'createdAt', header: 'Created', sortValue: p => p.createdAt, cell: p => <span className="whitespace-nowrap text-fg-muted">{p.createdAt}</span>, hideBelow: 'md' },
        { id: 'version', header: 'Version', align: 'right', sortValue: p => p.version, cell: p => <span className="tabular-nums text-fg-muted">v{p.version}</span>, hideBelow: 'xl' },
      ]}
    />
  );
}
