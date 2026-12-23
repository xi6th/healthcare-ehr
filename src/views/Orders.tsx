import { Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const PRIORITY_TONE = { Routine: 'neutral', Urgent: 'amber', STAT: 'rose' } as const;
const STATUS_TONE = { Pending: 'amber', 'In Progress': 'sky', Completed: 'green', Cancelled: 'neutral' } as const;

export function Orders() {
  const { orders, addOrder, deleteOrder } = useMonitoring();
  type Row = (typeof orders)[number];

  return (
    <ListScreen<Row>
      title="Orders"
      description="Manage labs, imaging, and procedures"
      items={orders}
      noun="order"
      tabs={{
        allLabel: 'All orders',
        of: o => o.status,
        options: ['Pending', 'In Progress', 'Completed', 'Cancelled'].map(s => ({ id: s, label: s })),
      }}
      fields={[
        { id: 'type', label: 'Type', get: o => o.type },
        { id: 'priority', label: 'Priority', get: o => o.priority },
      ]}
      searchText={o => `${o.name}\n${o.patientName}\n${o.type}`}
      searchPlaceholder="Search orders..."
      create={{ label: 'New Order', icon: <Plus size={16} />, path: '/orders/new' }}
      editPath={id => `/orders/${id}/edit`}
      csv={{
        filename: 'orders.csv',
        header: ['Order Name', 'Type', 'Patient', 'Priority', 'Status', 'Date'],
        row: o => [o.name, o.type, o.patientName, o.priority, o.status, o.date],
      }}
      onDelete={deleteOrder}
      onRestore={addOrder}
      columns={[
        {
          id: 'name',
          header: 'Order',
          sortValue: o => o.name.toLowerCase(),
          cell: o => (
            <div className="min-w-0">
              <div className="truncate font-semibold">{o.name}</div>
              <div className="truncate text-[12px] text-fg-subtle">{o.type}</div>
            </div>
          ),
        },
        { id: 'patient', header: 'Patient', sortValue: o => o.patientName, cell: o => o.patientName },
        { id: 'priority', header: 'Priority', sortValue: o => ['Routine', 'Urgent', 'STAT'].indexOf(o.priority), cell: o => <Badge tone={PRIORITY_TONE[o.priority]}>{o.priority}</Badge> },
        { id: 'status', header: 'Status', sortValue: o => o.status, cell: o => <Badge tone={STATUS_TONE[o.status]} dot>{o.status}</Badge> },
        { id: 'date', header: 'Date', sortValue: o => o.date, cell: o => <span className="whitespace-nowrap text-fg-muted">{o.date}</span>, hideBelow: 'md' },
      ]}
    />
  );
}
