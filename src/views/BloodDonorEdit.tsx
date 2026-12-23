import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { EditPage } from '@/components/ui/EditPage';
import { FormSection, Placeholder } from '@/components/ui/FormSection';
import { Field, ChoiceChips } from '@/components/ui/Field';
import { EntryFields, checkEntry, type EntryField } from '@/components/ui/EntryList';
import { ANTIGENS, BLOOD_TYPES, RARE_PHENOTYPES, type BloodDonor } from '@/lib/bloodMatch';

const EMPTY: BloodDonor = {
  id: '', name: '', bloodType: '', sex: '', dob: '', phone: '', city: '',
  status: 'Available', consentToContact: '', antigenNegative: [],
};

const PERSON: EntryField[] = [
  { key: 'name', label: 'Full name', required: true },
  { key: 'sex', label: 'Sex', type: 'select', required: true, options: ['Female', 'Male'] },
  { key: 'dob', label: 'Date of birth', type: 'date', required: true },
  { key: 'city', label: 'City or area', required: true },
  { key: 'phone', label: 'Phone', required: true },
  { key: 'email', label: 'Email' },
  { key: 'consentToContact', label: 'Consents to be contacted', type: 'select', required: true, options: ['Yes', 'No'] },
];
const BLOOD: EntryField[] = [
  { key: 'bloodType', label: 'Blood type', type: 'select', required: true, options: BLOOD_TYPES },
  { key: 'rarePhenotype', label: 'Rare phenotype', type: 'select', options: RARE_PHENOTYPES, hint: 'Leave blank if none' },
];
const ELIGIBILITY: EntryField[] = [
  { key: 'status', label: 'Status', type: 'select', required: true, options: ['Available', 'Deferred', 'Inactive'] },
  { key: 'deferralUntil', label: 'Deferred until', type: 'date', when: d => d.status === 'Deferred' },
  { key: 'lastDonation', label: 'Last whole blood donation', type: 'date' },
  { key: 'weight', label: 'Weight (kg)', type: 'number', min: 20, max: 300 },
  { key: 'hemoglobin', label: 'Haemoglobin (g/dL)', type: 'number', min: 3, max: 25, step: 0.1 },
  { key: 'notes', label: 'Notes', type: 'textarea', full: true },
];

export function BloodDonorEdit() {
  const id = useParams().id as string | undefined;
  const { bloodDonors, addBloodDonor, updateBloodDonor } = useMonitoring();
  const isCreateMode = !id;
  const existing = bloodDonors.find(d => d.id === id);
  const [initial] = useState<BloodDonor>(existing ?? EMPTY);
  const [donor, setDonor] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tab, setTab] = useState('person');

  if (!isCreateMode && !existing) return <Placeholder>This donor is not in the register.</Placeholder>;

  const groups = { person: PERSON, blood: BLOOD, eligibility: ELIGIBILITY };
  const draft = donor as unknown as Record<string, string>;
  const set = (key: string, value: string) => setDonor(prev => ({ ...prev, [key]: value }));

  const save = () => {
    const found = checkEntry(Object.values(groups).flat(), draft);
    setErrors(found);
    const first = (Object.keys(groups) as (keyof typeof groups)[]).find(g => groups[g].some(f => found[f.key]));
    if (first) {
      setTab(first);
      return false;
    }
    if (isCreateMode) addBloodDonor({ ...donor, id: `${Date.now()}` });
    else updateBloodDonor(donor);
  };

  return (
    <EditPage
      backLabel="Blood Donors"
      backHref="/blood-donors"
      redirectTo="/blood-donors"
      noun="donor"
      title={isCreateMode ? 'New Donor' : initial.name}
      subtitle={[donor.bloodType, donor.rarePhenotype, donor.city].filter(Boolean).join(' • ') || 'Add a donor to the register'}
      isNew={isCreateMode}
      dirty={JSON.stringify(donor) !== JSON.stringify(initial)}
      tabs={[
        { id: 'person', label: 'Donor' },
        { id: 'blood', label: 'Blood Profile' },
        { id: 'eligibility', label: 'Eligibility' },
      ]}
      tab={tab}
      onTab={setTab}
      onSave={save}
      onDiscard={() => { setDonor(initial); setErrors({}); }}
    >
      {tab === 'person' && <FormSection title="Donor and Consent" columns={1}>
        <EntryFields fields={PERSON} draft={draft} onChange={set} errors={errors} />
      </FormSection>}

      {tab === 'blood' && <FormSection title="Blood Profile" description="Record laboratory-confirmed results only." columns={1}>
        <EntryFields fields={BLOOD} draft={draft} onChange={set} errors={errors} />
        <Field label="Confirmed antigen-negative" hint="Leave unselected if not tested">
          <ChoiceChips multiple options={ANTIGENS} value={donor.antigenNegative ?? []} onChange={v => setDonor(prev => ({ ...prev, antigenNegative: v }))} />
        </Field>
      </FormSection>}

      {tab === 'eligibility' && <FormSection title="Eligibility" description="Screen the donor again before every donation; this is only a guide to who to call." columns={1}>
        <EntryFields fields={ELIGIBILITY} draft={draft} onChange={set} errors={errors} />
      </FormSection>}
    </EditPage>
  );
}
