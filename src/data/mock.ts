import type { BloodDonor } from '@/lib/bloodMatch';
import { Activity, Users, Calendar, AlertCircle, FileText, MessageSquare, Settings, Shield, Stethoscope, Microscope, Clipboard, BarChart2, Pill, Video, DollarSign, CheckSquare } from 'lucide-react';

// --- Interfaces ---

export interface User {
  id: string;
  name: string;
  role: 'Super Admin' | 'Hospital Admin' | 'Doctor' | 'Nurse' | 'Consultant' | 'Patient' | 'Lab Technician' | 'Auditor';
  department?: string;
  avatar: string;
}
export interface Staff {
  shifts?: ShiftEntry[];
  assignments?: AssignmentEntry[];
  reviews?: PerformanceReview[];
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  avatar: string;
  credentials: string[];
  specialty?: string;
  joinedDate: string;
}
export interface Role {
  assignments?: RoleAssignment[];
  accessReviews?: AccessReview[];
  id: string;
  name: string;
  description: string;
  level: number;
  usersCount: number;
  permissions: Permission[];
}
export interface Permission {
  module: string;
  actions: {
    view: boolean;
    create: boolean;
    edit: boolean;
    delete: boolean;
    approve: boolean;
  };
}
export interface Vitals {
  hr: number;
  bp: string;
  temp: number;
  spo2: number;
  rr: number; // Respiratory Rate
  lastUpdated: string;
  ecg?: 'Normal' | 'Abnormal' | 'Arrhythmia';
  glucose?: number;
  painLevel?: number;
}
export interface LabResult {
  specimen?: string;
  collectedAt?: string;
  flag?: string;
  corrections?: LabCorrection[];
  id: string;
  patientId: string;
  testName: string;
  date: string;
  status: 'Pending' | 'Completed' | 'Reviewed';
  value?: string;
  range?: string;
  unit?: string;
  doctorNotes?: string;
  attachmentUrl?: string;
  orderedBy: string;
}
export interface Medication {
  route?: string;
  indication?: string;
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
  status: 'Active' | 'Discontinued' | 'Completed';
}
export interface HistoryEntry {
  id: string;
  category: string;
  condition: string;
  clinicalStatus: string;
  onset?: string;
  relation?: string;
  notes?: string;
}
export interface ShiftEntry { id: string; date: string; start: string; end: string; shiftType: string; unit: string; notes?: string; }
export interface AssignmentEntry { id: string; patientId: string; role: string; acuity: string; start: string; end?: string; illnessSeverity: string; summary: string; actions?: string; contingency?: string; }
export interface PerformanceReview { id: string; periodStart: string; periodEnd: string; reviewer: string; patientCare: string; knowledge: string; practiceImprovement: string; communication: string; professionalism: string; systemsPractice: string; outcome: string; comments?: string; }
export interface RoleAssignment { id: string; staffId: string; effective: string; expires?: string; reason: string; }
export interface AccessReview { id: string; date: string; reviewer: string; decision: string; nextReview?: string; notes?: string; }
export interface PlanMedication { id: string; name: string; dose: string; route: string; frequency: string; indication: string; action: string; notes?: string; }
export interface PlanApproval { id: string; reviewer: string; role: string; decision: string; date: string; comments?: string; }
export interface VisitEvent { id: string; status: string; date: string; reason?: string; notes?: string; }
export interface LabCorrection { id: string; date: string; correctedBy: string; previousValue: string; correctedValue: string; reason: string; notifiedTo: string; }
export interface OrderResult { resultedAt: string; performedBy: string; interpretation: string; findings: string; impression: string; communicatedTo?: string; communicationMode?: string; communicatedAt?: string; }
export interface DialysisSession {
  id: string; date: string; modality: string; access: string; centre?: string; minutes?: string;
  preWeight?: string; postWeight?: string; dryWeight?: string; preBp?: string; postBp?: string;
  ufVolume?: string; ktv?: string; complications?: string; notes?: string;
}
export interface TransplantRecord {
  id: string; date: string; organ: string; centre: string; donorType: string; donorId: string;
  donorName?: string; relationship?: string; donorAge?: string; donorSex?: string; donorBloodType: string;
  hlaMismatch?: string; crossmatch?: string; donorCmv?: string; recipientCmv?: string;
  graftStatus: string; graftEndDate?: string; immunosuppression?: string; notes?: string;
}
export interface Allergy {
  type?: string;
  category?: string;
  criticality?: string;
  verification?: string;
  clinicalStatus?: string;
  onset?: string;
  notes?: string;
  id: string;
  allergen: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
  reaction: string;
}
export interface ConsultantNote {
  reason?: string;
  impression?: string;
  followUp?: string;
  communicatedTo?: string;
  id: string;
  consultantName: string;
  specialty: string;
  date: string;
  note: string;
  recommendation: string;
  type: 'Progress Note' | 'Consult' | 'Discharge Summary';
}
export interface TreatmentPlan {
  medications?: PlanMedication[];
  approvals?: PlanApproval[];
  id: string;
  patientId: string;
  diagnosis: string;
  planDetails: string;
  createdBy: string;
  createdAt: string;
  status: 'Draft' | 'Pending Approval' | 'Active' | 'Completed';
  approvedBy?: string;
  version: number;
  goals: string[];
  timeline: {
    start: string;
    end: string;
    review: string;
  };
}
export interface Insurance {
  provider: string;
  policyNumber: string;
  groupNumber: string;
  planType: string;
  status: 'Active' | 'Expired';
}
export interface CareTeamMember {
  id: string;
  name: string;
  role: string;
  specialty?: string;
  assignedDate: string;
}
export interface Patient {
  rarePhenotype?: string;
  antigenNegative?: string[];
  dialysis?: DialysisSession[];
  transplants?: TransplantRecord[];
  history?: HistoryEntry[];
  id: string;
  name: string;
  mrn: string;
  age: number;
  gender: string;
  dob: string;
  bloodType: string;
  contact: string;
  address: string;
  condition: string;
  department: string;
  status: 'Stable' | 'Critical' | 'Monitoring';
  admissionStatus: 'Hospitalized' | 'Outpatient' | 'Discharged' | 'ICU';
  isMonitored: boolean;
  vitals: Vitals;
  trend: 'improving' | 'stable' | 'deteriorating';
  admissionDate: string;
  attendingPhysician: string;
  assignedNurse?: string;
  medicalHistory: string[];
  medications: Medication[];
  allergies: Allergy[];
  labResults: LabResult[];
  consultantNotes: ConsultantNote[];
  treatmentPlans: TreatmentPlan[];
  photoUrl: string;
  insurance: Insurance;
  careTeam: CareTeamMember[];
  roomNumber?: string;
}
export interface Appointment {
  events?: VisitEvent[];
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  time: string;
  date: string;
  type: string;
  specialty: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Pending Approval';
  duration: number;
  notes?: string;
}
export interface Message {
  id: string;
  sender: string;
  senderRole: string;
  content: string;
  timestamp: string;
  read: boolean;
  priority: 'Normal' | 'Urgent';
  threadId?: string;
}
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: string;
  details: string;
}
export interface Order {
  result?: OrderResult;
  id: string;
  type: 'Lab' | 'Imaging' | 'Medication' | 'Procedure' | 'Consult';
  name: string;
  patientId: string;
  patientName: string;
  priority: 'Routine' | 'Urgent' | 'STAT';
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  orderedBy: string;
  date: string;
  instructions?: string;
}

// --- Mock Data ---

export const currentUser: User = {
  id: 'u1',
  name: 'Dr. Sarah Reynolds',
  role: 'Doctor',
  department: 'Cardiology',
  avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100&h=100'
};
export const staffMembers: Staff[] = [{
  id: 'u1',
  name: 'Dr. Sarah Reynolds',
  role: 'Doctor',
  department: 'Cardiology',
  email: 's.reynolds@medipulse.ai',
  phone: '555-0101',
  status: 'Active',
  avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100&h=100',
  credentials: ['MD', 'FACC'],
  specialty: 'Cardiology',
  joinedDate: '2018-03-15'
}, {
  id: 'u2',
  name: 'Dr. James Chen',
  role: 'Doctor',
  department: 'Endocrinology',
  email: 'j.chen@medipulse.ai',
  phone: '555-0102',
  status: 'Active',
  avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100',
  credentials: ['MD', 'PhD'],
  specialty: 'Endocrinology',
  joinedDate: '2019-06-20'
}, {
  id: 'u3',
  name: 'Dr. Gregory House',
  role: 'Doctor',
  department: 'Diagnostics',
  email: 'g.house@medipulse.ai',
  phone: '555-0103',
  status: 'Active',
  avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=100&h=100',
  credentials: ['MD'],
  specialty: 'Infectious Disease',
  joinedDate: '2015-01-10'
}, {
  id: 'u4',
  name: 'Nurse Mildred Ratched',
  role: 'Nurse',
  department: 'Psychiatry',
  email: 'm.ratched@medipulse.ai',
  phone: '555-0104',
  status: 'Active',
  avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=100&h=100',
  credentials: ['RN', 'BSN'],
  joinedDate: '2010-11-05'
}, {
  id: 'u5',
  name: 'Dr. Lisa Cuddy',
  role: 'Hospital Admin',
  department: 'Administration',
  email: 'l.cuddy@medipulse.ai',
  phone: '555-0105',
  status: 'Active',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100',
  credentials: ['MD', 'MBA'],
  joinedDate: '2012-08-15'
}];
export const roles: Role[] = [{
  id: 'r1',
  name: 'Doctor',
  description: 'Full clinical access, prescribing rights',
  level: 3,
  usersCount: 24,
  permissions: [{
    module: 'Patients',
    actions: {
      view: true,
      create: true,
      edit: true,
      delete: false,
      approve: true
    }
  }]
}, {
  id: 'r2',
  name: 'Nurse',
  description: 'Clinical access, vitals monitoring',
  level: 2,
  usersCount: 45,
  permissions: [{
    module: 'Patients',
    actions: {
      view: true,
      create: false,
      edit: true,
      delete: false,
      approve: false
    }
  }]
}, {
  id: 'r3',
  name: 'Admin',
  description: 'System configuration, user management',
  level: 4,
  usersCount: 5,
  permissions: [{
    module: 'Settings',
    actions: {
      view: true,
      create: true,
      edit: true,
      delete: true,
      approve: true
    }
  }]
}];
export const patients: Patient[] = [{
  id: '1',
  name: 'Sarah Jenkins',
  mrn: 'MRN-78291',
  age: 45,
  gender: 'F',
  dob: '1979-05-12',
  bloodType: 'A+',
  contact: '(555) 123-4567',
  address: '123 Maple Ave, Springfield',
  condition: 'Post-op Cardiac',
  department: 'Cardiology',
  status: 'Stable',
  admissionStatus: 'Hospitalized',
  isMonitored: true,
  vitals: {
    hr: 72,
    bp: '120/80',
    temp: 98.6,
    spo2: 98,
    rr: 16,
    lastUpdated: 'Just now',
    ecg: 'Normal',
    glucose: 95,
    painLevel: 2
  },
  trend: 'improving',
  admissionDate: '2023-10-15',
  attendingPhysician: 'Dr. Reynolds',
  assignedNurse: 'Nurse Ratched',
  medicalHistory: ['Hypertension', 'Type 2 Diabetes'],
  medications: [{
    id: 'm1',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Daily',
    startDate: '2023-10-16',
    prescribedBy: 'Dr. Reynolds',
    status: 'Active'
  }, {
    id: 'm2',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice Daily',
    startDate: '2023-10-16',
    prescribedBy: 'Dr. Reynolds',
    status: 'Active'
  }],
  allergies: [{
    id: 'a1',
    allergen: 'Penicillin',
    severity: 'Severe',
    reaction: 'Anaphylaxis'
  }],
  labResults: [{
    id: 'l1',
    patientId: '1',
    testName: 'CBC',
    date: '2023-10-20',
    status: 'Completed',
    value: 'Normal',
    doctorNotes: 'All counts within range',
    orderedBy: 'Dr. Reynolds'
  }, {
    id: 'l2',
    patientId: '1',
    testName: 'Lipid Panel',
    date: '2023-10-21',
    status: 'Pending',
    orderedBy: 'Dr. Reynolds'
  }],
  consultantNotes: [{
    id: 'c1',
    consultantName: 'Dr. Chen',
    specialty: 'Endocrinology',
    date: '2023-10-18',
    note: 'Blood sugar levels stabilizing.',
    recommendation: 'Continue current insulin regimen.',
    type: 'Consult'
  }],
  treatmentPlans: [{
    id: 'tp1',
    patientId: '1',
    diagnosis: 'Post-operative recovery',
    planDetails: 'Monitor vitals q4h, physical therapy daily.',
    createdBy: 'Dr. Reynolds',
    createdAt: '2023-10-16',
    status: 'Active',
    version: 1,
    goals: ['Ambulate 50ft', 'Pain < 3/10'],
    timeline: {
      start: '2023-10-16',
      end: '2023-10-30',
      review: '2023-10-23'
    }
  }],
  photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100',
  insurance: {
    provider: 'Blue Cross',
    policyNumber: 'BC-123456789',
    groupNumber: 'GRP-999',
    planType: 'PPO',
    status: 'Active'
  },
  careTeam: [{
    id: 'u1',
    name: 'Dr. Reynolds',
    role: 'Attending Physician',
    specialty: 'Cardiology',
    assignedDate: '2023-10-15'
  }, {
    id: 'u4',
    name: 'Nurse Ratched',
    role: 'Head Nurse',
    assignedDate: '2023-10-15'
  }],
  roomNumber: '304'
}, {
  id: '2',
  name: 'Robert Chen',
  mrn: 'MRN-99281',
  age: 62,
  gender: 'M',
  dob: '1961-08-23',
  bloodType: 'O-',
  contact: '(555) 987-6543',
  address: '456 Oak Ln, Metropolis',
  condition: 'Hypertension Crisis',
  department: 'Cardiology',
  status: 'Monitoring',
  admissionStatus: 'Hospitalized',
  isMonitored: true,
  vitals: {
    hr: 88,
    bp: '145/95',
    temp: 99.1,
    spo2: 96,
    rr: 18,
    lastUpdated: '2m ago',
    ecg: 'Abnormal',
    glucose: 110,
    painLevel: 4
  },
  trend: 'stable',
  admissionDate: '2023-10-20',
  attendingPhysician: 'Dr. Reynolds',
  medicalHistory: ['High Cholesterol', 'Smoker (former)'],
  medications: [{
    id: 'm3',
    name: 'Amlodipine',
    dosage: '5mg',
    frequency: 'Daily',
    startDate: '2023-10-20',
    prescribedBy: 'Dr. Reynolds',
    status: 'Active'
  }],
  allergies: [],
  labResults: [],
  consultantNotes: [],
  treatmentPlans: [],
  photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100',
  insurance: {
    provider: 'Aetna',
    policyNumber: 'AE-987654321',
    groupNumber: 'GRP-555',
    planType: 'HMO',
    status: 'Active'
  },
  careTeam: [{
    id: 'u1',
    name: 'Dr. Reynolds',
    role: 'Attending Physician',
    specialty: 'Cardiology',
    assignedDate: '2023-10-20'
  }],
  roomNumber: '305'
}, {
  id: '3',
  name: 'Emily Davis',
  mrn: 'MRN-11234',
  age: 28,
  gender: 'F',
  dob: '1995-02-14',
  bloodType: 'B+',
  contact: '(555) 555-5555',
  address: '789 Pine St, Gotham',
  condition: 'Acute Asthma',
  department: 'Pulmonology',
  status: 'Critical',
  admissionStatus: 'ICU',
  isMonitored: true,
  vitals: {
    hr: 110,
    bp: '130/85',
    temp: 101.2,
    spo2: 92,
    rr: 24,
    lastUpdated: 'Live',
    ecg: 'Normal',
    glucose: 88,
    painLevel: 6
  },
  trend: 'deteriorating',
  admissionDate: '2023-10-22',
  attendingPhysician: 'Dr. House',
  medicalHistory: ['Asthma'],
  medications: [{
    id: 'm4',
    name: 'Albuterol',
    dosage: '2.5mg',
    frequency: 'Nebulizer q4h',
    startDate: '2023-10-22',
    prescribedBy: 'Dr. House',
    status: 'Active'
  }],
  allergies: [{
    id: 'a2',
    allergen: 'Peanuts',
    severity: 'Severe',
    reaction: 'Anaphylaxis'
  }],
  labResults: [{
    id: 'l3',
    patientId: '3',
    testName: 'Blood Gas',
    date: '2023-10-22',
    status: 'Completed',
    value: 'pH 7.32',
    doctorNotes: 'Respiratory acidosis indicated.',
    orderedBy: 'Dr. House'
  }],
  consultantNotes: [],
  treatmentPlans: [{
    id: 'tp2',
    patientId: '3',
    diagnosis: 'Status Asthmaticus',
    planDetails: 'Continuous nebulization, IV steroids.',
    createdBy: 'Dr. House',
    createdAt: '2023-10-22',
    status: 'Pending Approval',
    version: 1,
    goals: ['SpO2 > 95%', 'RR < 20'],
    timeline: {
      start: '2023-10-22',
      end: '2023-10-25',
      review: '2023-10-23'
    }
  }],
  photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100',
  insurance: {
    provider: 'UnitedHealthcare',
    policyNumber: 'UH-11223344',
    groupNumber: 'GRP-111',
    planType: 'PPO',
    status: 'Active'
  },
  careTeam: [{
    id: 'u3',
    name: 'Dr. House',
    role: 'Attending Physician',
    specialty: 'Pulmonology',
    assignedDate: '2023-10-22'
  }],
  roomNumber: 'ICU-04'
}, {
  id: '4',
  name: 'Michael Ross',
  mrn: 'MRN-44512',
  age: 55,
  gender: 'M',
  dob: '1968-11-30',
  bloodType: 'AB+',
  contact: '(555) 222-3333',
  address: '321 Elm St, Smallville',
  condition: 'Diabetes T2 Control',
  department: 'Endocrinology',
  status: 'Stable',
  admissionStatus: 'Outpatient',
  isMonitored: false,
  vitals: {
    hr: 68,
    bp: '128/82',
    temp: 98.4,
    spo2: 99,
    rr: 14,
    lastUpdated: '15m ago',
    ecg: 'Normal',
    glucose: 140,
    painLevel: 0
  },
  trend: 'stable',
  admissionDate: '2023-10-18',
  attendingPhysician: 'Dr. Chen',
  medicalHistory: ['Diabetes T2', 'Obesity'],
  medications: [{
    id: 'm5',
    name: 'Insulin Glargine',
    dosage: '20 units',
    frequency: 'Bedtime',
    startDate: '2023-10-18',
    prescribedBy: 'Dr. Chen',
    status: 'Active'
  }],
  allergies: [],
  labResults: [],
  consultantNotes: [],
  treatmentPlans: [],
  photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100',
  insurance: {
    provider: 'Medicare',
    policyNumber: 'MC-555666777',
    groupNumber: 'N/A',
    planType: 'Part A/B',
    status: 'Active'
  },
  careTeam: [{
    id: 'u2',
    name: 'Dr. Chen',
    role: 'Attending Physician',
    specialty: 'Endocrinology',
    assignedDate: '2023-10-18'
  }]
}];
export const appointments: Appointment[] = [{
  id: '1',
  patientId: '1',
  patientName: 'Sarah Jenkins',
  doctorId: 'u1',
  doctorName: 'Dr. Reynolds',
  time: '09:00',
  date: '2023-10-24',
  type: 'Follow-up',
  specialty: 'Cardiology',
  status: 'Scheduled',
  duration: 30
}, {
  id: '2',
  patientId: '2',
  patientName: 'Robert Chen',
  doctorId: 'u1',
  doctorName: 'Dr. Reynolds',
  time: '10:30',
  date: '2023-10-24',
  type: 'Consultation',
  specialty: 'Cardiology',
  status: 'Scheduled',
  duration: 45
}, {
  id: '3',
  patientId: '4',
  patientName: 'Michael Ross',
  doctorId: 'u2',
  doctorName: 'Dr. Chen',
  time: '11:15',
  date: '2023-10-24',
  type: 'Check-up',
  specialty: 'Endocrinology',
  status: 'Pending Approval',
  duration: 15
}, {
  id: '4',
  patientId: '3',
  patientName: 'Emily Davis',
  doctorId: 'u3',
  doctorName: 'Dr. House',
  time: '13:00',
  date: '2023-10-24',
  type: 'Emergency Review',
  specialty: 'Pulmonology',
  status: 'Scheduled',
  duration: 60
}];
export const messages: Message[] = [{
  id: '1',
  sender: 'Dr. Chen',
  senderRole: 'Consultant',
  content: 'Can you review the labs for patient Sarah Jenkins?',
  timestamp: '10:30 AM',
  read: false,
  priority: 'Normal'
}, {
  id: '2',
  sender: 'Nurse Ratched',
  senderRole: 'Nurse',
  content: 'Patient Emily Davis SpO2 dropping below 90%.',
  timestamp: '11:45 AM',
  read: false,
  priority: 'Urgent'
}];
export const auditLogs: AuditLog[] = [{
  id: '1',
  userId: 'u1',
  userName: 'Dr. Reynolds',
  action: 'Viewed Record',
  target: 'Patient: Sarah Jenkins',
  timestamp: '2023-10-24 08:30:15',
  details: 'Accessed full medical history'
}, {
  id: '2',
  userId: 'u1',
  userName: 'Dr. Reynolds',
  action: 'Updated Vitals',
  target: 'Patient: Robert Chen',
  timestamp: '2023-10-24 09:15:22',
  details: 'Manual entry: BP 145/95'
}, {
  id: '3',
  userId: 'u2',
  userName: 'Dr. Chen',
  action: 'Approved Plan',
  target: 'Plan: TP-102',
  timestamp: '2023-10-24 10:05:00',
  details: 'Treatment plan for diabetes management approved'
}];
export const stats = [{
  label: 'Total Patients',
  value: '1,284',
  change: '+12%',
  icon: Users,
  trend: 'up' as const
}, {
  label: 'Appointments',
  value: '42',
  change: 'Today',
  icon: Calendar,
  trend: 'neutral' as const
}, {
  label: 'Pending Reviews',
  value: '8',
  change: '-2',
  icon: Activity,
  trend: 'down' as const
}, {
  label: 'Critical Alerts',
  value: '3',
  change: '+1',
  icon: AlertCircle,
  trend: 'up' as const,
  alert: true
}];
export const chartData = [{
  time: '08:00',
  hr: 72,
  temp: 98.6,
  spo2: 98,
  bp_sys: 120,
  bp_dia: 80
}, {
  time: '09:00',
  hr: 75,
  temp: 98.7,
  spo2: 97,
  bp_sys: 122,
  bp_dia: 82
}, {
  time: '10:00',
  hr: 78,
  temp: 98.9,
  spo2: 98,
  bp_sys: 125,
  bp_dia: 84
}, {
  time: '11:00',
  hr: 74,
  temp: 98.6,
  spo2: 99,
  bp_sys: 118,
  bp_dia: 78
}, {
  time: '12:00',
  hr: 72,
  temp: 98.5,
  spo2: 98,
  bp_sys: 120,
  bp_dia: 80
}, {
  time: '13:00',
  hr: 82,
  temp: 99.1,
  spo2: 96,
  bp_sys: 130,
  bp_dia: 85
}, {
  time: '14:00',
  hr: 79,
  temp: 98.8,
  spo2: 97,
  bp_sys: 126,
  bp_dia: 83
}];
export const queueItems = [{
  id: '1',
  patientName: 'Emily Davis',
  mrn: 'MRN-11234',
  requestType: 'Medication Review',
  priority: 'High' as const,
  requester: 'Dr. Smith',
  timeWaited: '15m'
}, {
  id: '2',
  patientName: 'Thomas Anderson',
  mrn: 'MRN-33211',
  requestType: 'Lab Analysis',
  priority: 'Medium' as const,
  requester: 'Dr. Jones',
  timeWaited: '45m'
}, {
  id: '3',
  patientName: 'Jessica Wong',
  mrn: 'MRN-88992',
  requestType: 'Discharge Summary',
  priority: 'Low' as const,
  requester: 'Nurse Ratched',
  timeWaited: '2h'
}];
export const orders: Order[] = [{
  id: '1',
  type: 'Lab',
  name: 'CBC with Diff',
  patientId: '1',
  patientName: 'Sarah Jenkins',
  priority: 'Routine',
  status: 'Pending',
  orderedBy: 'Dr. Reynolds',
  date: '2023-10-24'
}, {
  id: '2',
  type: 'Imaging',
  name: 'Chest X-Ray',
  patientId: '3',
  patientName: 'Emily Davis',
  priority: 'STAT',
  status: 'In Progress',
  orderedBy: 'Dr. House',
  date: '2023-10-24'
}, {
  id: '3',
  type: 'Medication',
  name: 'Lisinopril 10mg',
  patientId: '2',
  patientName: 'Robert Chen',
  priority: 'Routine',
  status: 'Completed',
  orderedBy: 'Dr. Reynolds',
  date: '2023-10-23'
}];
// Derived exports for MonitoringContext
export const labResults: LabResult[] = patients.flatMap(p => p.labResults.map(l => ({
  ...l,
  patientId: p.id
})));

export const treatmentPlans: TreatmentPlan[] = patients.flatMap(p => p.treatmentPlans.map(tp => ({
  ...tp,
  patientId: p.id
})));

// Demo donors; all fictional.
export const bloodDonors: BloodDonor[] = [
  { id: 'bd1', name: 'Demo Donor Ada', bloodType: 'O-', sex: 'Female', dob: '1990-04-02', phone: '555-0141', city: 'Boston', status: 'Available', consentToContact: 'Yes', lastDonation: '2026-07-01', antigenNegative: ['K', 'E', 'Fya'] },
  { id: 'bd2', name: 'Demo Donor Ben', bloodType: 'A+', sex: 'Male', dob: '1985-09-19', phone: '555-0142', city: 'Cambridge', status: 'Available', consentToContact: 'Yes', lastDonation: '2026-09-15', antigenNegative: ['K'] },
  { id: 'bd3', name: 'Demo Donor Chi', bloodType: 'B+', sex: 'Female', dob: '1996-01-23', phone: '555-0143', city: 'Somerville', status: 'Deferred', consentToContact: 'Yes', deferralUntil: '2027-03-01', antigenNegative: [] },
  { id: 'bd4', name: 'Demo Donor Dee', bloodType: 'O+', sex: 'Male', dob: '1978-11-08', phone: '555-0144', city: 'Boston', status: 'Available', consentToContact: 'Yes', rarePhenotype: 'Bombay (Oh)', antigenNegative: [] },
  { id: 'bd5', name: 'Demo Donor Eli', bloodType: 'AB-', sex: 'Male', dob: '2000-06-30', phone: '555-0145', city: 'Quincy', status: 'Available', consentToContact: 'Yes', antigenNegative: ['K', 'Jka'] },
];
