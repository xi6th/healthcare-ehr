import React, { useMemo, useState } from 'react';
import { Search, Mic, Save, Clock, Sparkles } from 'lucide-react';
import { patients } from '@/data/mock';
export function ClinicalNotes() {
  const [noteType, setNoteType] = useState('SOAP');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [encounterSummary, setEncounterSummary] = useState('');
  const [subjective, setSubjective] = useState('');
  const [objective, setObjective] = useState('');
  const [assessment, setAssessment] = useState('');
  const [plan, setPlan] = useState('');
  const [aiStatus, setAiStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [aiError, setAiError] = useState<string | null>(null);

  const selectedPatient = useMemo(() => {
    if (!selectedPatientId) return null;
    return patients.find(p => p.id === selectedPatientId) ?? null;
  }, [selectedPatientId]);

  const canDraft = Boolean(selectedPatientId) && encounterSummary.trim().length > 10;

  const handleGenerateDraft = async () => {
    if (!canDraft || aiStatus === 'loading') return;
    setAiStatus('loading');
    setAiError(null);
    try {
      const response = await fetch('/api/ai/note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          noteType,
          patientId: selectedPatientId,
          summary: encounterSummary.trim(),
          existing: { subjective, objective, assessment, plan },
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.error || 'Unable to generate a draft note.');
      }

      const payload = await response.json();
      setSubjective(payload.subjective ?? '');
      setObjective(payload.objective ?? '');
      setAssessment(payload.assessment ?? '');
      setPlan(payload.plan ?? '');
      setAiStatus('idle');
    } catch (error) {
      setAiStatus('error');
      setAiError(error instanceof Error ? error.message : 'AI draft failed.');
    }
  };

  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Notes</h1>
          <p className="text-slate-500 text-sm">
            Documentation and progress notes
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <Clock className="w-4 h-4" /> History
          </button>
          <button
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 border ${
              canDraft && aiStatus !== 'loading'
                ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
            }`}
            onClick={handleGenerateDraft}
            disabled={!canDraft || aiStatus === 'loading'}
            title={canDraft ? 'Generate an AI draft' : 'Select a patient and add a summary to draft'}
          >
            <Sparkles className="w-4 h-4" />
            {aiStatus === 'loading' ? 'Drafting...' : 'AI Draft'}
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Note
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Patient
            </label>
            <div className="relative mb-4">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {patients.map(p => {
                const isActive = p.id === selectedPatientId;
                return (
                  <div
                    key={p.id}
                    className={`p-3 rounded-lg cursor-pointer border transition-colors ${
                      isActive
                        ? 'bg-blue-50 border-blue-200'
                        : 'hover:bg-slate-50 border-transparent hover:border-slate-100'
                    }`}
                    onClick={() => setSelectedPatientId(p.id)}
                  >
                  <div className="font-medium text-sm text-slate-900">
                    {p.name}
                  </div>
                  <div className="text-xs text-slate-500">{p.mrn}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">AI Drafting</div>
                <div className="text-xs text-slate-500">
                  Provide a short encounter summary to draft a note.
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <textarea
              rows={6}
              className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Example: 52F with T2DM presents with 3 days of dysuria and suprapubic pain. UA positive for nitrites, afebrile, stable vitals. Discussed hydration and started nitrofurantoin."
              value={encounterSummary}
              onChange={event => setEncounterSummary(event.target.value)}
            />
            {selectedPatient ? (
              <div className="text-xs text-slate-500">
                Drafting for {selectedPatient.name} ({selectedPatient.mrn})
              </div>
            ) : (
              <div className="text-xs text-amber-600">
                Select a patient to enable AI drafting.
              </div>
            )}
            {aiStatus === 'error' && aiError ? (
              <div className="text-xs text-rose-600">{aiError}</div>
            ) : null}
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
              <div className="flex gap-4">
                {['SOAP', 'Progress', 'H&P', 'Discharge'].map(type => <button key={type} onClick={() => setNoteType(type)} className={`text-sm font-medium pb-4 -mb-4 border-b-2 transition-colors ${noteType === type ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                    {type} Note
                  </button>)}
              </div>
              <button className="text-slate-400 hover:text-blue-600 transition-colors" title="Voice Dictation">
                <Mic className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Subjective
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Patient's chief complaint, history of present illness..."
                  value={subjective}
                  onChange={event => setSubjective(event.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Objective
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Physical exam findings, vital signs, lab results..."
                  value={objective}
                  onChange={event => setObjective(event.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Assessment
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Diagnosis and differential diagnoses..."
                  value={assessment}
                  onChange={event => setAssessment(event.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Plan
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Treatment plan, medications, follow-up..."
                  value={plan}
                  onChange={event => setPlan(event.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
