import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { User, FileText, Pill, AlertTriangle, Activity, TestTube, Stethoscope, Save, X, ChevronLeft, Plus, Trash2, Users, Bed } from 'lucide-react';
import { patients, staffMembers, type Patient } from '@/data/mock';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMonitoring } from '@/contexts/MonitoringContext';

const DEFAULT_NEW_PATIENT: Patient = {
  id: '',
  name: '',
  mrn: '',
  age: 0,
  gender: 'Male',
  dob: '',
  bloodType: '',
  contact: '',
  address: '',
  condition: '',
  department: 'General',
  status: 'Stable',
  admissionStatus: 'Outpatient',
  isMonitored: false,
  trend: 'stable',
  admissionDate: new Date().toISOString().split('T')[0],
  attendingPhysician: '',
  photoUrl: 'https://i.pravatar.cc/150?img=68',
  roomNumber: '',
  medicalHistory: [],
  medications: [],
  allergies: [],
  labResults: [],
  consultantNotes: [],
  treatmentPlans: [],
  careTeam: [],
  insurance: {
    provider: '',
    policyNumber: '',
    groupNumber: '',
    planType: '',
    status: 'Active'
  },
  vitals: {
    hr: 72,
    spo2: 98,
    temp: 37.0,
    rr: 16,
    bp: '120/80',
    lastUpdated: 'Live'
  }
};

export function PatientEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const {
    patients: globalPatients,
    updatePatient,
    addPatient
  } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';

  // Find patient from global context or use default for new
  const existingPatient = globalPatients.find(p => p.id === id);
  const patient = isCreateMode ? DEFAULT_NEW_PATIENT : (existingPatient || patients[0]);

  const [activeTab, setActiveTab] = useState('demographics');
  const [formData, setFormData] = useState(patient);

  const handleSave = () => {
    if (isCreateMode) {
      // Generate new ID and MRN for new patient
      const newPatient = {
        ...formData,
        id: Date.now().toString(),
        mrn: `MRN-${Date.now().toString().slice(-6)}`,
        photoUrl: formData.photoUrl || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
      };
      addPatient(newPatient);
    } else {
      updatePatient(formData);
    }
    router.push('/patients');
  };

  const tabs = [{
    id: 'demographics',
    label: 'Demographics',
    icon: User
  }, {
    id: 'admission',
    label: 'Admission',
    icon: Bed
  }, {
    id: 'care-team',
    label: 'Care Team',
    icon: Users
  }, {
    id: 'history',
    label: 'Medical History',
    icon: FileText
  }, {
    id: 'medications',
    label: 'Medications',
    icon: Pill
  }, {
    id: 'allergies',
    label: 'Allergies',
    icon: AlertTriangle
  }, {
    id: 'vitals',
    label: 'Vitals History',
    icon: Activity
  }, {
    id: 'labs',
    label: 'Lab Results',
    icon: TestTube
  }, {
    id: 'notes',
    label: 'Consultant Notes',
    icon: Stethoscope
  }];

  return <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/patients')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              {isCreateMode ? 'New Patient' : patient.name}
              {!isCreateMode && <span className={`text-sm px-2 py-0.5 rounded-full font-medium ${patient.status === 'Critical' ? 'bg-red-100 text-red-700' : patient.status === 'Monitoring' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                {patient.status}
              </span>}
            </h1>
            <p className="text-slate-500 text-sm">
              {isCreateMode ? 'Create a new patient record' : `MRN: ${patient.mrn} • ${patient.age} yrs • ${patient.gender}`}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => router.push('/patients')} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <X className="w-4 h-4" /> Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm">
            <Save className="w-4 h-4" /> {isCreateMode ? 'Create Patient' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex">
            {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${activeTab === tab.id ? 'border-blue-500 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>)}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'demographics' && <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Personal Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border-slate-200 text-sm"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      MRN
                    </label>
                    <input
                      type="text"
                      value={formData.mrn}
                      disabled
                      className="w-full rounded-lg border-slate-200 bg-slate-50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full rounded-lg border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Gender *
                    </label>
                    <select
                      value={formData.gender}
                      onChange={e => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full rounded-lg border-slate-200 text-sm"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Contact & Address
                </h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.contact}
                    onChange={e => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full rounded-lg border-slate-200 text-sm"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Address *
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border-slate-200 text-sm"
                    placeholder="Enter full address"
                  />
                </div>
              </div>
            </div>}

          {activeTab === 'admission' && <div className="space-y-6">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Admission Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Admission Status *
                  </label>
                  <select
                    value={formData.admissionStatus}
                    onChange={e => setFormData({ ...formData, admissionStatus: e.target.value as any })}
                    className="w-full rounded-lg border-slate-200 text-sm"
                  >
                    <option value="Hospitalized">Hospitalized</option>
                    <option value="Outpatient">Outpatient</option>
                    <option value="ICU">ICU</option>
                    <option value="Discharged">Discharged</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Department *
                  </label>
                  <select
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                    className="w-full rounded-lg border-slate-200 text-sm"
                  >
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Oncology</option>
                    <option>Pediatrics</option>
                    <option>Emergency</option>
                    <option>General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Room / Bed
                  </label>
                  <input
                    type="text"
                    value={formData.roomNumber}
                    onChange={e => setFormData({ ...formData, roomNumber: e.target.value })}
                    className="w-full rounded-lg border-slate-200 text-sm"
                    placeholder="e.g. 304-A"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Admission Date *
                  </label>
                  <input
                    type="date"
                    value={formData.admissionDate}
                    onChange={e => setFormData({ ...formData, admissionDate: e.target.value })}
                    className="w-full rounded-lg border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-blue-900">
                      Live Monitoring
                    </h4>
                    <p className="text-sm text-blue-700">
                      Enable real-time vitals tracking for this patient
                    </p>
                  </div>
                  <button
                    onClick={() => setFormData({ ...formData, isMonitored: !formData.isMonitored })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${formData.isMonitored ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.isMonitored ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </div>}

          {activeTab === 'care-team' && <div className="space-y-6">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-semibold text-slate-900">
                  Assigned Care Team
                </h3>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Assign Staff
                </button>
              </div>

              <div className="space-y-4">
                {(formData.careTeam || []).map((member, idx) => <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          {member.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          {member.role} • {member.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-slate-400">
                        Assigned: {member.assignedDate}
                      </span>
                      <button className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>)}

                {/* Quick Assign Form (Mock) */}
                <div className="p-4 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">
                    Assign New Member
                  </h4>
                  <div className="flex gap-3">
                    <select className="flex-1 rounded-lg border-slate-200 text-sm">
                      <option>Select Staff Member...</option>
                      {staffMembers.map(s => <option key={s.id} value={s.id}>
                          {s.name} ({s.role})
                        </option>)}
                    </select>
                    <select className="w-48 rounded-lg border-slate-200 text-sm">
                      <option>Attending Physician</option>
                      <option>Primary Nurse</option>
                      <option>Consultant</option>
                      <option>Specialist</option>
                    </select>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                      Assign
                    </button>
                  </div>
                </div>
              </div>
            </div>}

          {activeTab === 'medications' && <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-slate-900">
                  Current Medications
                </h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add Medication
                </button>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 rounded-l-lg">Medication</th>
                    <th className="px-4 py-2">Dosage</th>
                    <th className="px-4 py-2">Frequency</th>
                    <th className="px-4 py-2">Start Date</th>
                    <th className="px-4 py-2">Prescriber</th>
                    <th className="px-4 py-2 rounded-r-lg"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(formData.medications || []).map(med => <tr key={med.id}>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {med.name}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{med.dosage}</td>
                      <td className="px-4 py-3 text-slate-600">
                        {med.frequency}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {med.startDate}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {med.prescribedBy}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-red-500 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>)}
                  {(formData.medications || []).length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                        No medications added yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>}

          {activeTab === 'vitals' && !isCreateMode && <div className="space-y-6">
              <h3 className="font-semibold text-slate-900">
                Vitals Trends (Last 24h)
              </h3>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[{
                time: '00:00',
                hr: 72,
                spo2: 98
              }, {
                time: '04:00',
                hr: 68,
                spo2: 99
              }, {
                time: '08:00',
                hr: 75,
                spo2: 97
              }, {
                time: '12:00',
                hr: 82,
                spo2: 98
              }, {
                time: '16:00',
                hr: 78,
                spo2: 96
              }, {
                time: '20:00',
                hr: 74,
                spo2: 98
              }]}>
                    <defs>
                      <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{
                  fill: '#94a3b8'
                }} />
                    <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#94a3b8'
                }} />
                    <Tooltip contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }} />
                    <Area type="monotone" dataKey="hr" stroke="#f43f5e" fillOpacity={1} fill="url(#colorHr)" name="Heart Rate" />
                    <Area type="monotone" dataKey="spo2" stroke="#06b6d4" fillOpacity={0} strokeWidth={2} name="SpO2" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>}

          {activeTab === 'vitals' && isCreateMode && <div className="text-center py-12 text-slate-500">
              Vitals history will be available after creating the patient record
            </div>}

          {/* Placeholders for other tabs */}
          {activeTab === 'history' && <div className="text-center py-12 text-slate-500">
              Medical History content placeholder
            </div>}
          {activeTab === 'allergies' && <div className="text-center py-12 text-slate-500">
              Allergies content placeholder
            </div>}
          {activeTab === 'labs' && <div className="text-center py-12 text-slate-500">
              Lab Results content placeholder
            </div>}
          {activeTab === 'notes' && <div className="text-center py-12 text-slate-500">
              Consultant Notes content placeholder
            </div>}
        </div>
      </div>
    </div>;
}
