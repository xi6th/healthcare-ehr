/** Sample content for the patient portal: demo patient accounts are not yet linked to a patient record. */
export const VISITS = [
  { id: 1, doctor: 'Dr. Sarah Reynolds', date: 'Jan 20, 2027', time: '10:00 AM', type: 'Follow-up', location: 'Clinic' },
  { id: 2, doctor: 'Dr. Michael Chen', date: 'Feb 5, 2027', time: '02:30 PM', type: 'Consultation', location: 'Telemedicine' },
]

export const MEDICINES = [
  { id: 1, name: 'Metformin 500mg', dosage: 'Twice daily', nextRefill: 'Jan 25, 2027', remaining: '18 days', doses: [1, 0, 1] },
  { id: 2, name: 'Lisinopril 10mg', dosage: 'Once daily', nextRefill: 'Feb 1, 2027', remaining: '25 days', doses: [1, 0, 0] },
  { id: 3, name: 'Vitamin D3 1000IU', dosage: 'Once daily', nextRefill: 'Jan 30, 2027', remaining: '20 days', doses: [0, 1, 0] },
]

export const RESULTS = [
  { id: 1, test: 'Complete Blood Count', date: 'Dec 10, 2026', status: 'normal' },
  { id: 2, test: 'Lipid Panel', date: 'Dec 10, 2026', status: 'review' },
  { id: 3, test: 'A1C', date: 'Nov 15, 2026', status: 'normal' },
]
