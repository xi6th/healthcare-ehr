import React from 'react';
import { CheckSquare, AlertTriangle, TrendingUp, Shield } from 'lucide-react';
export function QualityMeasures() {
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Quality Measures
          </h1>
          <p className="text-slate-500 text-sm">
            Compliance tracking and clinical outcomes
          </p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
            <Shield className="w-4 h-4" /> Compliance: 94%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-600" />
            HEDIS Measures
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700">Diabetes Care (HbA1c)</span>
                <span className="font-bold text-slate-900">88%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{
                width: '88%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700">Breast Cancer Screening</span>
                <span className="font-bold text-slate-900">76%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{
                width: '76%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700">Colorectal Screening</span>
                <span className="font-bold text-slate-900">92%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '92%'
              }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Patient Safety
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">
                Hospital Acquired Infections
              </span>
              <span className="text-sm font-bold text-green-700">0.2%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">
                Readmission Rate (30-day)
              </span>
              <span className="text-sm font-bold text-green-700">4.5%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">
                Medication Errors
              </span>
              <span className="text-sm font-bold text-amber-700">
                1 Reported
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Efficiency Metrics
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Avg Length of Stay</span>
              <span className="font-bold text-slate-900">3.2 Days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">ED Wait Time</span>
              <span className="font-bold text-slate-900">18 Mins</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Bed Occupancy</span>
              <span className="font-bold text-slate-900">82%</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}