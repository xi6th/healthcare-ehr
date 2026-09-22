import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ClipboardList, FileText, Activity, TestTube, Save, X, ChevronLeft } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Order } from '@/data/mock';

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

export function OrderEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { orders, addOrder, updateOrder } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingOrder = orders.find(o => o.id === id);

  const [formData, setFormData] = useState<Order>(
    isCreateMode ? DEFAULT_ORDER : (existingOrder || orders[0])
  );

  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Order Details', icon: ClipboardList },
    { id: 'instructions', label: 'Instructions', icon: FileText },
    { id: 'status', label: 'Status', icon: Activity },
    { id: 'results', label: 'Results', icon: TestTube }
  ];

  const handleSave = () => {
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
    router.push('/orders');
  };

  const updateField = (field: keyof Order, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/orders')}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Order' : 'Edit Order'}
            </h1>
            <p className="text-slate-500 text-sm">
              {formData.type} • {formData.priority}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/orders')}
            className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" /> {isCreateMode ? 'Create Order' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Order Information
                </h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Patient ID
                  </label>
                  <input
                    type="text"
                    value={formData.patientId}
                    onChange={(e) => updateField('patientId', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="P001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) => updateField('patientName', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Order Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="CBC with Diff"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => updateField('type', e.target.value as Order['type'])}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Lab</option>
                      <option>Imaging</option>
                      <option>Medication</option>
                      <option>Procedure</option>
                      <option>Consult</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) => updateField('priority', e.target.value as Order['priority'])}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Routine</option>
                      <option>Urgent</option>
                      <option>STAT</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ordered By
                  </label>
                  <input
                    type="text"
                    value={formData.orderedBy}
                    onChange={(e) => updateField('orderedBy', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Dr. Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'instructions' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Instructions
              </h3>
              <textarea
                value={formData.instructions || ''}
                onChange={(e) => updateField('instructions', e.target.value)}
                rows={6}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Special instructions..."
              />
            </div>
          )}

          {activeTab === 'status' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Current Status
              </h3>
              <select
                value={formData.status}
                onChange={(e) => updateField('status', e.target.value as Order['status'])}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="text-center py-12 text-slate-500">
              Results pending completion.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
