import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TestTube, FileText, Activity, Clock, Save, X, ChevronLeft } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { LabResult } from '@/data/mock';

const DEFAULT_LAB_RESULT: LabResult = {
  id: '',
  patientId: '',
  testName: '',
  date: new Date().toISOString().split('T')[0],
  status: 'Pending',
  value: '',
  range: '',
  unit: '',
  doctorNotes: '',
  orderedBy: 'Dr. Smith'
};

export function LabResultEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { labResults, addLabResult, updateLabResult } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingLabResult = labResults.find(l => l.id === id);

  const [formData, setFormData] = useState<LabResult>(
    isCreateMode ? DEFAULT_LAB_RESULT : (existingLabResult || labResults[0])
  );

  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Test Details', icon: TestTube },
    { id: 'results', label: 'Results', icon: Activity },
    { id: 'annotations', label: 'Annotations', icon: FileText },
    { id: 'history', label: 'History', icon: Clock }
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newLabResult: LabResult = {
        ...formData,
        id: Date.now().toString(),
        patientId: formData.patientId || 'P001'
      };
      addLabResult(newLabResult);
    } else {
      updateLabResult(formData);
    }
    router.push('/labs');
  };

  const updateField = (field: keyof LabResult, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/labs')}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Lab Result' : 'Edit Lab Result'}
            </h1>
            <p className="text-slate-500 text-sm">
              {formData.testName || 'Unnamed Test'} • {formData.status}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/labs')}
            className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" /> {isCreateMode ? 'Create Lab Result' : 'Save Changes'}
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
                  Test Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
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
                      Test Name
                    </label>
                    <input
                      type="text"
                      value={formData.testName}
                      onChange={(e) => updateField('testName', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="CBC with Diff"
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
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => updateField('status', e.target.value as 'Pending' | 'Completed' | 'Reviewed')}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Pending</option>
                      <option>Completed</option>
                      <option>Reviewed</option>
                    </select>
                  </div>
                  <div className="col-span-2">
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
                </div>
              </div>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Result Values
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Value
                  </label>
                  <input
                    type="text"
                    value={formData.value || ''}
                    onChange={(e) => updateField('value', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 4.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={formData.unit || ''}
                    onChange={(e) => updateField('unit', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., million/uL"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Reference Range
                  </label>
                  <input
                    type="text"
                    value={formData.range || ''}
                    onChange={(e) => updateField('range', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 4.5-11.0"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'annotations' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Doctor Notes
              </h3>
              <textarea
                value={formData.doctorNotes || ''}
                onChange={(e) => updateField('doctorNotes', e.target.value)}
                rows={6}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Add clinical notes or observations..."
              />
            </div>
          )}

          {activeTab === 'history' && (
            <div className="text-center py-12 text-slate-500">
              No previous test history available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
