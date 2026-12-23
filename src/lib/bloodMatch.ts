/**
 * Screening match for red cell donors. It narrows a register to who is worth calling;
 * it never replaces typing, antibody screening and crossmatch in the laboratory.
 */
export const BLOOD_TYPES = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
export const RARE_PHENOTYPES = ['Bombay (Oh)', 'Rh-null'];
export const ANTIGENS = ['C', 'c', 'E', 'e', 'K', 'k', 'Fya', 'Fyb', 'Jka', 'Jkb', 'S', 's', 'U', 'Vel'];

export interface BloodNeed {
  bloodType: string;
  rarePhenotype?: string;
  /** Antigens the patient must not receive, usually because of an antibody. */
  antigenNegative?: string[];
}

export interface BloodDonor extends BloodNeed {
  id: string;
  name: string;
  sex: string;
  dob: string;
  phone: string;
  email?: string;
  city: string;
  status: string;
  consentToContact: string;
  lastDonation?: string;
  deferralUntil?: string;
  weight?: string;
  hemoglobin?: string;
  notes?: string;
}

const abo = (type: string) => type.replace(/[+-]$/, '');

export function redCellCompatible(recipient: string, donor: string) {
  if (!BLOOD_TYPES.includes(recipient) || !BLOOD_TYPES.includes(donor)) return false;
  const aboOk = abo(donor) === 'O' || abo(donor) === abo(recipient) || abo(recipient) === 'AB';
  const rhOk = recipient.endsWith('+') || donor.endsWith('-');
  return aboOk && rhOk;
}

/** Whether this donor's blood suits the need, ignoring whether they can give today. */
export function suits(need: BloodNeed, donor: BloodDonor) {
  // Rare phenotypes match only their own kind, and those donors are kept for those patients.
  if ((need.rarePhenotype || '') !== (donor.rarePhenotype || '')) return false;
  if (!redCellCompatible(need.bloodType, donor.bloodType)) return false;
  // Only antigens the donor is recorded negative for count; unrecorded means unknown.
  return (need.antigenNegative ?? []).every(a => donor.antigenNegative?.includes(a));
}

/** Days between whole blood donations. */
export const DONATION_INTERVAL_DAYS = 56;

/** Reasons the donor should not be called today. Empty means none are recorded. */
export function barriers(donor: BloodDonor, today: string) {
  const out: string[] = [];
  if (donor.status !== 'Available') out.push(donor.status);
  if (donor.consentToContact !== 'Yes') out.push('No consent to contact');
  if (donor.deferralUntil && donor.deferralUntil > today) out.push(`Deferred until ${donor.deferralUntil}`);
  if (donor.lastDonation) {
    const days = (Date.parse(today) - Date.parse(donor.lastDonation)) / 86_400_000;
    if (days < DONATION_INTERVAL_DAYS) out.push(`Donated ${Math.max(0, Math.floor(days))} days ago`);
  }
  if (donor.weight && Number(donor.weight) < 50) out.push('Under 50 kg');
  const minimum = donor.sex === 'Male' ? 13 : 12.5;
  if (donor.hemoglobin && Number(donor.hemoglobin) < minimum) out.push(`Haemoglobin under ${minimum} g/dL`);
  return out;
}

export function findDonors(need: BloodNeed, donors: BloodDonor[], today: string) {
  const matches = donors.filter(d => suits(need, d)).map(donor => ({ donor, barriers: barriers(donor, today) }));
  // Callable first; then exact type, which spares O-negative stock.
  return matches.sort((a, b) =>
    Number(a.barriers.length > 0) - Number(b.barriers.length > 0) ||
    Number(b.donor.bloodType === need.bloodType) - Number(a.donor.bloodType === need.bloodType) ||
    a.donor.name.localeCompare(b.donor.name));
}
