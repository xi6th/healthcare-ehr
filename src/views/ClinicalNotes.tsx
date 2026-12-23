import React, { useMemo, useState } from 'react';
import { Search, Mic, Save, Clock, Sparkles } from 'lucide-react';
import { patients } from '@/data/mock';import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { PageHeader, Card, Tabs } from '@/components/ui/parts';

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
      <PageHeader
        title="Clinical Notes"
        description="Documentation and progress notes"
        actions={
          <>
            <Button variant="secondary" icon={<Clock size={15} />}>History</Button>
            <Button
              variant="lime"
              icon={<Sparkles size={15} />}
              onClick={handleGenerateDraft}
              disabled={!canDraft || aiStatus === 'loading'}
              title={canDraft ? 'Generate an AI draft' : 'Select a patient and add a summary to draft'}
            >
              {aiStatus === 'loading' ? 'Drafting…' : 'AI Draft'}
            </Button>
            <Button icon={<Save size={15} />}>Save Note</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-4">
            <div className="mb-2 text-[13px] font-semibold">Select Patient</div>
            <div className="relative mb-3">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
              <Input aria-label="Search patients" placeholder="Search..." className="pl-10" />
            </div>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {patients.map(p => {
                const isActive = p.id === selectedPatientId;
                return (
                  <div
                    key={p.id}
                    className={`p-3 rounded-lg cursor-pointer border transition-colors ${
                      isActive
                        ? 'bg-mint border-forest/25'
                        : 'hover:bg-surface-2 border-transparent hover:border-line'
                    }`}
                    onClick={() => setSelectedPatientId(p.id)}
                  >
                  <div className="font-medium text-sm text-fg">
                    {p.name}
                  </div>
                  <div className="text-xs text-fg-muted">{p.mrn}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-fg">AI Drafting</div>
                <div className="text-xs text-fg-muted">
                  Provide a short encounter summary to draft a note.
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-amber" />
            </div>
            <Textarea
              rows={6}
              aria-label="Encounter summary"
              placeholder="Example: 52F with T2DM presents with 3 days of dysuria and suprapubic pain. UA positive for nitrites, afebrile, stable vitals. Discussed hydration and started nitrofurantoin."
              value={encounterSummary}
              onChange={event => setEncounterSummary(event.target.value)}
            />
            {selectedPatient ? (
              <div className="text-xs text-fg-muted">
                Drafting for {selectedPatient.name} ({selectedPatient.mrn})
              </div>
            ) : (
              <div className="text-xs text-amber">
                Select a patient to enable AI drafting.
              </div>
            )}
            {aiStatus === 'error' && aiError ? (
              <div className="text-xs text-rose">{aiError}</div>
            ) : null}
          </Card>
        </div>

        {/* Editor */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <div className="flex items-center justify-between gap-3 border-b border-line px-3 sm:px-5">
              <Tabs
                className=""
                value={noteType}
                onChange={setNoteType}
                tabs={['SOAP', 'Progress', 'H&P', 'Discharge'].map(type => ({ id: type, label: `${type} Note` }))}
              />
              <Button variant="ghost" size="sm" aria-label="Voice Dictation" title="Voice Dictation" icon={<Mic size={17} />} />
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <Field label="Subjective" htmlFor="note-subjective">
                <Textarea id="note-subjective" rows={4} placeholder="Patient's chief complaint, history of present illness..." value={subjective} onChange={event => setSubjective(event.target.value)} />
              </Field>
              <Field label="Objective" htmlFor="note-objective">
                <Textarea id="note-objective" rows={4} placeholder="Physical exam findings, vital signs, lab results..." value={objective} onChange={event => setObjective(event.target.value)} />
              </Field>
              <Field label="Assessment" htmlFor="note-assessment">
                <Textarea id="note-assessment" rows={3} placeholder="Diagnosis and differential diagnoses..." value={assessment} onChange={event => setAssessment(event.target.value)} />
              </Field>
              <Field label="Plan" htmlFor="note-plan">
                <Textarea id="note-plan" rows={4} placeholder="Treatment plan, medications, follow-up..." value={plan} onChange={event => setPlan(event.target.value)} />
              </Field>
            </div>
          </Card>
        </div>
      </div>
    </div>;
}
