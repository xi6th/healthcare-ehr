import React, { useState } from 'react';
import { Search, Pill, AlertTriangle, CheckCircle, History, FileText } from 'lucide-react';
import { patients } from '@/data/mock';
export function EPrescribing() {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [medication, setMedication] = useState('');
  const [showInteraction, setShowInteraction] = useState(false);
  const handleMedicationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMedication(e.target.value);
    // Simulate interaction check
    if (e.target.value.toLowerCase().includes('aspirin')) {
      setShowInteraction(true);
    } else {
      setShowInteraction(false);
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">E-Prescribing</h1>
          <p className="text-slate-500 text-sm">
            Create and manage digital prescriptions
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
          <History className="w-4 h-4" /> History
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prescription Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              New Prescription
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Patient
                </label>
                <select className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500" value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}>
                  <option value="">Select Patient...</option>
                  {patients.map(p => <option key={p.id} value={p.id}>
                      {p.name} (MRN: {p.mrn})
                    </option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Medication
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search drug name..." className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500" value={medication} onChange={handleMedicationSearch} />
                </div>
              </div>

              {showInteraction && <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-800">
                      Drug Interaction Warning
                    </h4>
                    <p className="text-xs text-amber-700 mt-1">
                      Potential interaction detected with patient&apos;s current
                      medication (Warfarin). Risk of increased bleeding.
                    </p>
                  </div>
                </div>}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Dosage
                  </label>
                  <input type="text" placeholder="e.g. 10mg" className="w-full rounded-lg border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Frequency
                  </label>
                  <select className="w-full rounded-lg border-slate-200 text-sm">
                    <option>Once Daily (QD)</option>
                    <option>Twice Daily (BID)</option>
                    <option>Three Times Daily (TID)</option>
                    <option>As Needed (PRN)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Dispense Amount
                  </label>
                  <input type="number" placeholder="30" className="w-full rounded-lg border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Refills
                  </label>
                  <input type="number" placeholder="0" className="w-full rounded-lg border-slate-200 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Pharmacy Notes
                </label>
                <textarea rows={3} className="w-full rounded-lg border-slate-200 text-sm"></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50">
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Sign & Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Patient Allergies</h3>
            {selectedPatient ? <div className="space-y-2">
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-red-700">
                    Penicillin
                  </span>
                  <span className="text-xs bg-white px-2 py-0.5 rounded border border-red-200 text-red-600">
                    Severe
                  </span>
                </div>
              </div> : <p className="text-sm text-slate-500 italic">
                Select a patient to view allergies
              </p>}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">
              Recent Prescriptions
            </h3>
            <div className="space-y-3">
              <div className="p-3 border border-slate-100 rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-slate-900 text-sm">
                    Lisinopril 10mg
                  </span>
                  <span className="text-xs text-slate-500">Today</span>
                </div>
                <p className="text-xs text-slate-500">
                  Sarah Jenkins • Dr. Reynolds
                </p>
              </div>
              <div className="p-3 border border-slate-100 rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-slate-900 text-sm">
                    Metformin 500mg
                  </span>
                  <span className="text-xs text-slate-500">Yesterday</span>
                </div>
                <p className="text-xs text-slate-500">
                  Michael Ross • Dr. Chen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}