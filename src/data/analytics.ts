/**
 * Invented history for the dashboard trend charts. The app keeps no history of its own, so none of
 * this comes from the records; every screen that draws it says so.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export type Row = Record<string, string | number>
export type Spec = {
  kind: 'area' | 'line' | 'column' | 'donut' | 'radar'
  title: string
  span: 4 | 6 | 8 | 12
  data: Row[]
  /** Series key to legend name. */
  series: Record<string, string>
  stacked?: boolean
}

const rows = (labels: string[], columns: Record<string, number[]>): Row[] =>
  labels.map((label, i) => ({ label, ...Object.fromEntries(Object.entries(columns).map(([k, v]) => [k, v[i]])) }))
const slices = (parts: Record<string, number>): Row[] => Object.entries(parts).map(([label, value]) => ({ label, value }))

export const TRENDS: Record<'doctor' | 'nurse' | 'reception' | 'admin' | 'patient', Spec[]> = {
  doctor: [
    { kind: 'area', title: 'Consultations per month', span: 8, stacked: true, series: { clinic: 'In clinic', video: 'Video' },
      data: rows(MONTHS, { clinic: [86, 92, 104, 98, 110, 118, 112, 121, 130, 126, 138, 129], video: [22, 26, 31, 35, 33, 40, 44, 41, 48, 52, 55, 58] }) },
    { kind: 'donut', title: 'Diagnoses seen', span: 4, series: { value: 'Patients' }, data: slices({ Hypertension: 34, Diabetes: 27, Asthma: 16, Cardiac: 14, Other: 9 }) },
    { kind: 'line', title: 'Average HbA1c and blood pressure control (%)', span: 6, series: { hba1c: 'HbA1c at target', bp: 'BP at target' },
      data: rows(MONTHS, { hba1c: [54, 55, 57, 58, 57, 60, 62, 63, 64, 66, 67, 68], bp: [61, 60, 63, 62, 65, 66, 68, 67, 70, 71, 72, 74] }) },
    { kind: 'column', title: 'Lab results this week', span: 6, stacked: true, series: { normal: 'Normal', abnormal: 'Abnormal' },
      data: rows(DAYS, { normal: [18, 22, 19, 25, 21, 9, 6], abnormal: [4, 3, 6, 5, 4, 2, 1] }) },
    { kind: 'radar', title: 'Care quality against target', span: 4, series: { score: 'This quarter', target: 'Target' },
      data: rows(['Screening', 'Follow-up', 'Med review', 'Vaccines', 'Notes on time', 'Safety'], { score: [82, 74, 88, 69, 91, 95], target: [85, 80, 85, 80, 90, 95] }) },
    { kind: 'column', title: 'Readmissions within 30 days', span: 8, series: { readmitted: 'Readmitted' },
      data: rows(MONTHS, { readmitted: [14, 12, 13, 11, 12, 10, 9, 11, 8, 9, 7, 6] }) },
  ],
  nurse: [
    { kind: 'area', title: 'Observations recorded today', span: 8, series: { done: 'Done', due: 'Due' }, stacked: false,
      data: rows(['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'], { done: [8, 21, 18, 24, 17, 22, 19, 12], due: [10, 24, 20, 24, 20, 24, 22, 16] }) },
    { kind: 'donut', title: 'Early warning score', span: 4, series: { value: 'Patients' }, data: slices({ 'Low (0–4)': 19, 'Medium (5–6)': 6, 'High (7+)': 3 }) },
    { kind: 'column', title: 'Medication rounds this week', span: 6, stacked: true, series: { given: 'Given', late: 'Late', missed: 'Missed' },
      data: rows(DAYS, { given: [64, 68, 62, 70, 66, 58, 55], late: [5, 4, 7, 3, 6, 4, 2], missed: [1, 0, 2, 0, 1, 1, 0] }) },
    { kind: 'line', title: 'Bed occupancy (%)', span: 6, series: { ward: 'Ward', icu: 'ICU' },
      data: rows(DAYS, { ward: [78, 82, 85, 88, 84, 76, 73], icu: [70, 75, 80, 90, 85, 70, 65] }) },
    { kind: 'radar', title: 'Ward safety checks (%)', span: 4, series: { score: 'This week' },
      data: rows(['Falls', 'Pressure care', 'Hand hygiene', 'ID bands', 'Pain review', 'Handover'], { score: [88, 82, 94, 97, 79, 90] }) },
    { kind: 'area', title: 'Admissions and discharges', span: 8, series: { admitted: 'Admitted', discharged: 'Discharged' },
      data: rows(MONTHS, { admitted: [42, 39, 47, 44, 51, 48, 45, 50, 53, 49, 56, 61], discharged: [38, 41, 43, 46, 47, 50, 44, 47, 52, 50, 51, 55] }) },
  ],
  reception: [
    { kind: 'area', title: 'Check-ins through the day', span: 8, series: { booked: 'Booked', walkin: 'Walk-in' }, stacked: true,
      data: rows(['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'], { booked: [6, 14, 18, 16, 8, 10, 15, 17, 12, 7], walkin: [1, 3, 4, 5, 3, 2, 4, 3, 2, 1] }) },
    { kind: 'donut', title: 'How visits were booked', span: 4, series: { value: 'Visits' }, data: slices({ Phone: 41, Online: 33, 'Front desk': 18, Referral: 8 }) },
    { kind: 'column', title: 'Attendance this week', span: 6, stacked: true, series: { attended: 'Attended', noshow: 'No-show', cancelled: 'Cancelled' },
      data: rows(DAYS, { attended: [52, 58, 49, 61, 55, 23, 0], noshow: [5, 3, 6, 4, 7, 2, 0], cancelled: [3, 4, 2, 5, 3, 1, 0] }) },
    { kind: 'line', title: 'Average wait (minutes)', span: 6, series: { wait: 'Wait', target: 'Target' },
      data: rows(MONTHS, { wait: [24, 22, 23, 20, 19, 21, 18, 17, 16, 17, 14, 13], target: [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15] }) },
    { kind: 'area', title: 'Payments collected', span: 8, series: { insurance: 'Insurance', self: 'Self-pay' }, stacked: true,
      data: rows(MONTHS, { insurance: [38, 41, 45, 43, 48, 52, 50, 55, 57, 60, 62, 66], self: [12, 11, 14, 15, 13, 16, 18, 17, 19, 18, 21, 23] }) },
    { kind: 'radar', title: 'Front desk service score', span: 4, series: { score: 'This month' },
      data: rows(['Greeting', 'Speed', 'Accuracy', 'Phones', 'Follow-up'], { score: [92, 78, 88, 73, 81] }) },
  ],
  admin: [
    { kind: 'area', title: 'Patient visits over the year', span: 8, series: { inpatient: 'Inpatient', outpatient: 'Outpatient' }, stacked: true,
      data: rows(MONTHS, { inpatient: [120, 132, 141, 138, 150, 149, 158, 162, 170, 168, 181, 190], outpatient: [310, 298, 342, 356, 371, 390, 365, 388, 412, 430, 441, 452] }) },
    { kind: 'donut', title: 'Payer mix', span: 4, series: { value: 'Share' }, data: slices({ Private: 46, Medicare: 24, Medicaid: 17, 'Self-pay': 13 }) },
    { kind: 'column', title: 'Revenue and cost (thousands)', span: 8, series: { revenue: 'Revenue', cost: 'Cost' },
      data: rows(MONTHS, { revenue: [420, 438, 465, 458, 490, 512, 505, 530, 548, 560, 585, 604], cost: [360, 366, 380, 384, 395, 401, 410, 414, 420, 431, 438, 447] }) },
    { kind: 'radar', title: 'Department performance', span: 4, series: { score: 'Score', target: 'Target' },
      data: rows(['Cardiology', 'Endocrine', 'Pulmonary', 'Diagnostics', 'Psychiatry'], { score: [89, 81, 76, 93, 72], target: [85, 85, 80, 90, 80] }) },
    { kind: 'line', title: 'Sign-ins per day', span: 6, series: { staff: 'Staff', patients: 'Patients' },
      data: rows(DAYS, { staff: [142, 156, 150, 161, 148, 62, 48], patients: [88, 95, 91, 104, 99, 71, 66] }) },
    { kind: 'column', title: 'Support tickets', span: 6, stacked: true, series: { closed: 'Closed', open: 'Open' },
      data: rows(MONTHS.slice(6), { closed: [31, 28, 35, 33, 29, 37], open: [6, 4, 7, 5, 3, 4] }) },
  ],
  patient: [
    { kind: 'area', title: 'Blood sugar (mg/dL)', span: 8, series: { fasting: 'Fasting', after: 'After meals' },
      data: rows(MONTHS, { fasting: [132, 128, 126, 121, 124, 118, 116, 114, 115, 110, 108, 106], after: [186, 180, 178, 171, 168, 165, 160, 158, 155, 150, 148, 144] }) },
    { kind: 'donut', title: 'Doses taken this month', span: 4, series: { value: 'Doses' }, data: slices({ 'On time': 78, Late: 9, Missed: 3 }) },
    { kind: 'line', title: 'Blood pressure (mmHg)', span: 6, series: { systolic: 'Systolic', diastolic: 'Diastolic' },
      data: rows(MONTHS, { systolic: [142, 139, 140, 136, 134, 133, 131, 130, 128, 127, 126, 124], diastolic: [92, 90, 89, 88, 86, 85, 84, 84, 83, 82, 81, 80] }) },
    { kind: 'column', title: 'Daily steps', span: 6, series: { steps: 'Steps' }, data: rows(DAYS, { steps: [5400, 6200, 4800, 7100, 6600, 8900, 7600] }) },
    { kind: 'line', title: 'Weight (kg)', span: 8, series: { weight: 'Weight' }, data: rows(MONTHS, { weight: [86, 85.4, 85, 84.1, 83.8, 83, 82.6, 82.1, 81.8, 81.2, 80.7, 80.3] }) },
    { kind: 'radar', title: 'Wellbeing check-in', span: 4, series: { score: 'This month' }, data: rows(['Sleep', 'Activity', 'Diet', 'Mood', 'Medicines'], { score: [68, 74, 61, 80, 90] }) },
  ],
}
