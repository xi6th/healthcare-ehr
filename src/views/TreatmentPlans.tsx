import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ClipboardList, Plus, CheckCircle, Clock, FileEdit, ChevronRight, User, Edit, Download, Trash2, CheckSquare, Square } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';

export function TreatmentPlans() {
  const router = useRouter();
  const { treatmentPlans, patients, deleteTreatmentPlan } = useMonitoring();
  const [selectedPlans, setSelectedPlans] = useState<string[]>([]);

  const allPlans = treatmentPlans.map(tp => {
    const patient = patients.find(p => p.id === tp.patientId);
    return {
      ...tp,
      patientName: patient?.name ?? 'Unknown patient',
      mrn: patient?.mrn ?? '—'
    };
  });

  const handleSelectPlan = (planId: string) => {
    setSelectedPlans(prev =>
      prev.includes(planId)
        ? prev.filter(id => id !== planId)
        : [...prev, planId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPlans.length === allPlans.length) {
      setSelectedPlans([]);
    } else {
      setSelectedPlans(allPlans.map(p => p.id));
    }
  };

  const handleBulkEdit = () => {
    if (selectedPlans.length === 1) {
      router.push(`/treatment-plans/${selectedPlans[0]}/edit`);
    } else {
      alert('Please select exactly one treatment plan to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedPlans.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedPlans.length} treatment plan(s)?`)) {
      selectedPlans.forEach(id => deleteTreatmentPlan(id));
      setSelectedPlans([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedPlans.length > 0
      ? allPlans.filter(p => selectedPlans.includes(p.id))
      : allPlans;

    const csv = [
      ['Patient', 'MRN', 'Diagnosis', 'Status', 'Created By', 'Created At'].join(','),
      ...dataToExport.map(p => [p.patientName, p.mrn, p.diagnosis, p.status, p.createdBy, p.createdAt].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'treatment-plans.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Treatment Plans</h1>
          <p className="text-slate-500 text-sm">
            Manage care protocols and approvals
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>
          <button onClick={() => router.push('/treatment-plans/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Create New Plan
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedPlans.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedPlans.length} selected
                </span>
                <button onClick={handleBulkEdit} className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Edit selected">
                  <Edit className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
                <button onClick={handleBulkDelete} className="bg-white border border-red-200 text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Delete selected">
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans List */}
        <div className="lg:col-span-2 space-y-4">
          {allPlans.map(plan => <motion.div key={plan.id} initial={{
          opacity: 0,
          y: 10
        }} animate={{
          opacity: 1,
          y: 0
        }} className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group relative ${selectedPlans.includes(plan.id) ? 'ring-2 ring-blue-500' : ''}`}>
              <div className="absolute top-4 left-4 z-10" onClick={e => e.stopPropagation()}>
                <button onClick={() => handleSelectPlan(plan.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  {selectedPlans.includes(plan.id) ? (
                    <CheckSquare className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </button>
              </div>
              <div onClick={() => router.push(`/treatment-plans/${plan.id}/edit`)} className="pl-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 text-lg">
                        {plan.patientName}
                      </h3>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {plan.mrn}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-blue-600">
                      {plan.diagnosis}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${plan.status === 'Active' ? 'bg-green-100 text-green-700' : plan.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                    {plan.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                    {plan.status === 'Pending Approval' && <Clock className="w-3 h-3" />}
                    {plan.status}
                  </span>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mb-4">
                  <p className="text-sm text-slate-700 line-clamp-2">
                    {plan.planDetails}
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" /> {plan.createdBy}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {plan.createdAt}
                    </span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                      v{plan.version}
                    </span>
                  </div>
                  <button className="text-blue-600 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Details <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>)}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Active Plans</span>
                <span className="font-bold text-slate-900">124</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                <span className="text-sm text-amber-700">Pending Approval</span>
                <span className="font-bold text-amber-900">8</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Drafts</span>
                <span className="font-bold text-slate-900">12</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-xl shadow-lg text-white">
            <h3 className="font-bold text-lg mb-2">Protocol Updates</h3>
            <p className="text-blue-100 text-sm mb-4">
              New guidelines for Type 2 Diabetes management have been released.
            </p>
            <button className="w-full bg-white text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
              Review Guidelines
            </button>
          </div>
        </div>
      </div>
    </div>;
}
