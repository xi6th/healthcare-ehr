import React from 'react';
import { CheckSquare, AlertTriangle, TrendingUp, Shield } from 'lucide-react';import { PageHeader } from '@/components/ui/parts';

export function QualityMeasures() {
  return <div className="space-y-6">
      <PageHeader
        title="Quality Measures"
        description="Compliance tracking and clinical outcomes"
        actions={
          <>
            <div className="flex gap-2">
          <span className="px-3 py-1 bg-mint text-forest-3 rounded-full text-sm font-medium flex items-center gap-2">
            <Shield className="w-4 h-4" /> Compliance: 94%
          </span>
        </div>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="font-bold text-fg mb-4 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-forest-3" />
            HEDIS Measures
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-fg">Diabetes Care (HbA1c)</span>
                <span className="font-bold text-fg">88%</span>
              </div>
              <div className="w-full bg-surface-2 rounded-full h-2">
                <div className="bg-forest h-2 rounded-full" style={{
                width: '88%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-fg">Breast Cancer Screening</span>
                <span className="font-bold text-fg">76%</span>
              </div>
              <div className="w-full bg-surface-2 rounded-full h-2">
                <div className="bg-amber h-2 rounded-full" style={{
                width: '76%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-fg">Colorectal Screening</span>
                <span className="font-bold text-fg">92%</span>
              </div>
              <div className="w-full bg-surface-2 rounded-full h-2">
                <div className="bg-forest-3 h-2 rounded-full" style={{
                width: '92%'
              }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="font-bold text-fg mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber" />
            Patient Safety
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-mint rounded-lg">
              <span className="text-sm font-medium text-fg">
                Hospital Acquired Infections
              </span>
              <span className="text-sm font-bold text-forest-3">0.2%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-mint rounded-lg">
              <span className="text-sm font-medium text-fg">
                Readmission Rate (30-day)
              </span>
              <span className="text-sm font-bold text-forest-3">4.5%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-soft rounded-lg">
              <span className="text-sm font-medium text-fg">
                Medication Errors
              </span>
              <span className="text-sm font-bold text-amber">
                1 Reported
              </span>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="font-bold text-fg mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-sky" />
            Efficiency Metrics
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-fg-muted">Avg Length of Stay</span>
              <span className="font-bold text-fg">3.2 Days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-fg-muted">ED Wait Time</span>
              <span className="font-bold text-fg">18 Mins</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-fg-muted">Bed Occupancy</span>
              <span className="font-bold text-fg">82%</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}