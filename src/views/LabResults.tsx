import { useMemo } from 'react';
import { Upload } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const TONE = { Pending: 'amber', Completed: 'green', Reviewed: 'sky' } as const;

export function LabResults() {
  const { labResults, patients, addLabResult, deleteLabResult } = useMonitoring();

  // Join lab results with their patient for display
  const allLabs = useMemo(() => labResults.map(l => {
    const patient = patients.find(p => p.id === l.patientId);
    return {
      ...l,
      patientName: patient?.name ?? 'Unknown patient',
      mrn: patient?.mrn ?? '—'
    };
  }), [labResults, patients]);
  type Row = (typeof allLabs)[number];

  return (
    <ListScreen<Row>
      title="Lab Results & Imaging"
      description="Manage diagnostic tests and reports"
      items={allLabs}
      noun="lab result"
      tabs={{
        allLabel: 'All results',
        of: l => l.status,
        options: ['Pending', 'Completed', 'Reviewed'].map(s => ({ id: s, label: s })),
      }}
      fields={[
        { id: 'test', label: 'Test', get: l => l.testName },
        { id: 'patient', label: 'Patient', get: l => l.patientName },
      ]}
      searchText={l => `${l.testName}\n${l.patientName}`}
      searchPlaceholder="Search by patient, test type..."
      create={{ label: 'Upload Results', icon: <Upload size={15} />, path: '/labs/new' }}
      editPath={id => `/labs/${id}/edit`}
      csv={{
        filename: 'lab-results.csv',
        header: ['Test Name', 'Patient', 'MRN', 'Date', 'Status', 'Result'],
        row: l => [l.testName, l.patientName, l.mrn, l.date, l.status, l.value || '--'],
      }}
      onDelete={deleteLabResult}
      // Drop the joined patient fields so only the stored record is restored.
      onRestore={({ patientName, mrn, ...lab }) => addLabResult(lab)}
      columns={[
        { id: 'test', header: 'Test name', sortValue: l => l.testName.toLowerCase(), cell: l => <span className="font-semibold">{l.testName}</span> },
        {
          id: 'patient',
          header: 'Patient',
          sortValue: l => l.patientName,
          cell: l => (
            <div className="min-w-0">
              <div className="truncate font-medium">{l.patientName}</div>
              <div className="truncate text-[12px] text-fg-subtle">{l.mrn}</div>
            </div>
          ),
        },
        { id: 'date', header: 'Date', sortValue: l => l.date, cell: l => <span className="whitespace-nowrap text-fg-muted">{l.date}</span>, hideBelow: 'md' },
        { id: 'status', header: 'Status', sortValue: l => l.status, cell: l => <Badge tone={TONE[l.status]} dot>{l.status}</Badge> },
        { id: 'result', header: 'Result', cell: l => (l.value ? <span className="font-mono">{l.value}</span> : <span className="text-fg-subtle">--</span>) },
      ]}
    />
  );
}
