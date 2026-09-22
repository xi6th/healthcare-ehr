import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ClipboardList, Pill, Target, Calendar, CheckCircle, Save, X, ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { TreatmentPlan } from '@/data/mock';

const DEFAULT_TREATMENT_PLAN: TreatmentPlan = {
  id: '',
  patientId: '',
  diagnosis: '',
  planDetails: '',
  createdBy: 'Dr. Smith',
  createdAt: new Date().toISOString().split('T')[0],
  status: 'Draft',
  approvedBy: '',
  version: 1,
  goals: [''],
  timeline: {
    start: new Date().toISOString().split('T')[0],
    end: '',
    review: ''
  }
};

export function TreatmentPlanEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { treatmentPlans, addTreatmentPlan, updateTreatmentPlan } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingPlan = treatmentPlans.find(tp => tp.id === id);

  const [formData, setFormData] = useState<TreatmentPlan>(
    isCreateMode ? DEFAULT_TREATMENT_PLAN : (existingPlan || treatmentPlans[0])
  );

  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Plan Details', icon: ClipboardList },
    { id: 'medications', label: 'Medications', icon: Pill },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
    { id: 'approvals', label: 'Approvals', icon: CheckCircle }
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newPlan: TreatmentPlan = {
        ...formData,
        id: Date.now().toString(),
        patientId: formData.patientId || 'P001',
        goals: formData.goals.filter(g => g.trim() !== '')
      };
      addTreatmentPlan(newPlan);
    } else {
      updateTreatmentPlan({
        ...formData,
        goals: formData.goals.filter(g => g.trim() !== '')
      });
    }
    router.push('/treatment-plans');
  };

  const updateField = (field: keyof TreatmentPlan, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateTimelineField = (field: keyof TreatmentPlan['timeline'], value: string) => {
    setFormData(prev => ({
      ...prev,
      timeline: { ...prev.timeline, [field]: value }
    }));
  };

  const updateGoal = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.map((g, i) => i === index ? value : g)
    }));
  };

  const addGoal = () => {
    setFormData(prev => ({
      ...prev,
      goals: [...prev.goals, '']
    }));
  };

  const removeGoal = (index: number) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/treatment-plans')}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Treatment Plan' : 'Edit Treatment Plan'}
            </h1>
            <p className="text-slate-500 text-sm">
              v{formData.version} • {formData.status}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/treatment-plans')}
            className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" /> {isCreateMode ? 'Create Plan' : 'Save Changes'}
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
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Plan Information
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
                  Diagnosis
                </label>
                <input
                  type="text"
                  value={formData.diagnosis}
                  onChange={(e) => updateField('diagnosis', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Type 2 Diabetes Mellitus"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Plan Details
                </label>
                <textarea
                  value={formData.planDetails}
                  onChange={(e) => updateField('planDetails', e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Detailed treatment plan..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Created By
                  </label>
                  <input
                    type="text"
                    value={formData.createdBy}
                    onChange={(e) => updateField('createdBy', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Dr. Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => updateField('status', e.target.value as TreatmentPlan['status'])}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>Draft</option>
                    <option>Pending Approval</option>
                    <option>Active</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Treatment Goals
              </h3>
              {formData.goals.map((goal, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => updateGoal(idx, e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder={`Goal ${idx + 1}`}
                  />
                  <button
                    onClick={() => removeGoal(idx)}
                    className="text-red-500 hover:text-red-700 px-2 text-sm font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addGoal}
                className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Goal
              </button>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.timeline.start}
                  onChange={(e) => updateTimelineField('start', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.timeline.end}
                  onChange={(e) => updateTimelineField('end', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Review Date
                </label>
                <input
                  type="date"
                  value={formData.timeline.review}
                  onChange={(e) => updateTimelineField('review', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {activeTab === 'medications' && (
            <div className="text-center py-12 text-slate-500">
              Medications module placeholder
            </div>
          )}

          {activeTab === 'approvals' && (
            <div className="text-center py-12 text-slate-500">
              Approvals workflow placeholder
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
