import { NextResponse } from 'next/server';
import { patients } from '@/data/mock';

type DraftRequest = {
  noteType?: string;
  patientId?: string | null;
  summary?: string;
  existing?: {
    subjective?: string;
    objective?: string;
    assessment?: string;
    plan?: string;
  };
};

const buildMockDraft = (input: DraftRequest) => {
  const patient = patients.find(p => p.id === input.patientId);
  const summary = input.summary?.trim() ?? '';

  const vitals = patient?.vitals
    ? `Vitals: HR ${patient.vitals.hr}, BP ${patient.vitals.bp}, Temp ${patient.vitals.temp}F, SpO2 ${patient.vitals.spo2}%, RR ${patient.vitals.rr}.`
    : 'Vitals not available.';

  const labs =
    patient?.labResults?.length
      ? `Recent labs: ${patient.labResults
          .slice(0, 2)
          .map(lab => `${lab.testName} ${lab.value ?? ''} ${lab.unit ?? ''}`.trim())
          .join('; ')}.`
      : 'No recent labs available.';

  const meds =
    patient?.medications?.length
      ? `Current meds: ${patient.medications
          .filter(med => med.status === 'Active')
          .slice(0, 3)
          .map(med => `${med.name} ${med.dosage} ${med.frequency}`)
          .join(', ')}.`
      : 'Medication list unavailable.';

  const allergies =
    patient?.allergies?.length
      ? `Allergies: ${patient.allergies.map(allergy => allergy.allergen).join(', ')}.`
      : 'No known allergies listed.';

  const subjective = [
    summary || 'Patient encounter summary not provided.',
    patient ? `Patient: ${patient.name}, ${patient.age} y/o ${patient.gender}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const objective = [vitals, labs].join(' ');

  const assessment = [
    patient?.condition ? `Assessment: ${patient.condition}.` : 'Assessment pending.',
    allergies,
  ].join(' ');

  const plan = [
    'Plan: Continue management per clinical judgment.',
    meds,
    'Follow up as indicated and review pending results.',
  ].join(' ');

  return { subjective, objective, assessment, plan };
};

const buildPrompt = (input: DraftRequest) => {
  const patient = patients.find(p => p.id === input.patientId);
  const summary = input.summary?.trim() ?? '';

  const vitals = patient?.vitals
    ? {
        hr: patient.vitals.hr,
        bp: patient.vitals.bp,
        temp_f: patient.vitals.temp,
        spo2: patient.vitals.spo2,
        rr: patient.vitals.rr,
      }
    : null;

  const labs = patient?.labResults?.length
    ? patient.labResults.slice(0, 3).map(lab => ({
        test: lab.testName,
        value: lab.value,
        unit: lab.unit,
        status: lab.status,
        date: lab.date,
      }))
    : [];

  const meds = patient?.medications?.length
    ? patient.medications
        .filter(med => med.status === 'Active')
        .slice(0, 5)
        .map(med => ({
          name: med.name,
          dosage: med.dosage,
          frequency: med.frequency,
        }))
    : [];

  const allergies = patient?.allergies?.length
    ? patient.allergies.map(allergy => ({
        allergen: allergy.allergen,
        severity: allergy.severity,
        reaction: allergy.reaction,
      }))
    : [];

  const promptPayload = {
    note_type: input.noteType ?? 'SOAP',
    encounter_summary: summary,
    patient: patient
      ? {
          name: patient.name,
          age: patient.age,
          gender: patient.gender,
          mrn: patient.mrn,
          condition: patient.condition,
          vitals,
          labs,
          medications: meds,
          allergies,
        }
      : null,
    existing_note: {
      subjective: input.existing?.subjective ?? '',
      objective: input.existing?.objective ?? '',
      assessment: input.existing?.assessment ?? '',
      plan: input.existing?.plan ?? '',
    },
  };

  return JSON.stringify(promptPayload, null, 2);
};

const extractJsonObject = (text: string) => {
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) return null;
  const candidate = text.slice(firstBrace, lastBrace + 1);
  try {
    return JSON.parse(candidate);
  } catch {
    return null;
  }
};

const callClaudeDraft = async (input: DraftRequest) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5';
  const version = process.env.ANTHROPIC_VERSION || '2023-06-01';

  if (!apiKey) {
    throw new Error('Missing ANTHROPIC_API_KEY environment variable.');
  }

  const prompt = buildPrompt(input);
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': version,
    },
    body: JSON.stringify({
      model,
      max_tokens: 700,
      temperature: 0.2,
      system:
        'You are a clinical documentation assistant. Draft concise clinical notes in SOAP format. ' +
        'Return only JSON with keys: subjective, objective, assessment, plan. Do not include markdown.',
      messages: [
        {
          role: 'user',
          content:
            'Using the data below, draft a clinical note. ' +
            'If information is missing, leave the section brief and non-speculative.\n\n' +
            prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    const message =
      errorPayload?.error?.message ||
      errorPayload?.error ||
      'Claude API request failed.';
    throw new Error(message);
  }

  const payload = await response.json();
  const text = payload?.content?.[0]?.text ?? '';
  const parsed = extractJsonObject(text);
  if (!parsed) {
    throw new Error('Claude response was not valid JSON.');
  }

  return {
    subjective: parsed.subjective ?? '',
    objective: parsed.objective ?? '',
    assessment: parsed.assessment ?? '',
    plan: parsed.plan ?? '',
  };
};

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => ({}))) as DraftRequest;
  const summary = payload.summary?.trim();

  if (!payload.patientId) {
    return NextResponse.json(
      { error: 'Select a patient before generating a draft.' },
      { status: 400 },
    );
  }

  if (!summary || summary.length < 10) {
    return NextResponse.json(
      { error: 'Please provide a brief encounter summary (10+ characters).' },
      { status: 400 },
    );
  }

  const useClaude = Boolean(process.env.ANTHROPIC_API_KEY);
  const draft = useClaude ? await callClaudeDraft(payload) : buildMockDraft(payload);
  return NextResponse.json({
    noteType: payload.noteType ?? 'SOAP',
    ...draft,
    disclaimer:
      'AI-generated draft. Review for clinical accuracy before saving.',
    provider: useClaude ? 'claude' : 'mock',
  });
}
