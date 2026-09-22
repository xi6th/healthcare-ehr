import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Calendar, Clock, User, FileText, Save, X, ChevronLeft, History } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { appointments, patients, staffMembers } from '@/data/mock';
import { Appointment } from '@/data/mock';

const DEFAULT_APPOINTMENT: Appointment = {
  id: '',
  patientId: '',
  patientName: '',
  doctorId: '',
  doctorName: '',
  date: new Date().toISOString().split('T')[0],
  time: '09:00',
  duration: 30,
  type: 'Initial Consult',
  specialty: 'General',
  status: 'Scheduled'
};

export function AppointmentEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { appointments: contextAppointments, addAppointment, updateAppointment } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingAppointment = contextAppointments.find(a => a.id === id);

  const [activeTab, setActiveTab] = useState('details');
  const [formData, setFormData] = useState<Appointment>(
    isCreateMode ? DEFAULT_APPOINTMENT : (existingAppointment || contextAppointments[0])
  );

  const handleSave = () => {
    if (isCreateMode) {
      const newAppointment: Appointment = {
        ...formData,
        id: Date.now().toString(),
        doctorName: staffMembers.find(s => s.id === formData.doctorId)?.name || 'Dr. Smith'
      };
      addAppointment(newAppointment);
    } else {
      updateAppointment(formData);
    }
    router.push('/appointments');
  };
  
  const tabs = [{
    id: 'details',
    label: 'Details',
    icon: Calendar
  }, {
    id: 'patient',
    label: 'Patient Info',
    icon: User
  }, {
    id: 'notes',
    label: 'Notes',
    icon: FileText
  }, {
    id: 'history',
    label: 'History',
    icon: History
  }];
  
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/appointments')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Appointment' : 'Edit Appointment'}
            </h1>
            <p className="text-slate-500 text-sm">
              {isCreateMode ? 'Schedule a new appointment' : `ID: #${formData.id} • ${formData.status}`}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => router.push('/appointments')} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <X className="w-4 h-4" /> Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm">
            <Save className="w-4 h-4" /> {isCreateMode ? 'Schedule' : 'Save Changes'}
          </button>
        </div>
      </div>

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
          {activeTab === 'details' && <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Schedule
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Date *
                    </label>
                    <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full rounded-lg border-slate-200 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Time *
                    </label>
                    <input type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full rounded-lg border-slate-200 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Duration (min) *
                    </label>
                    <input type="number" value={formData.duration} onChange={e => setFormData({...formData, duration: Number(e.target.value)})} className="w-full rounded-lg border-slate-200 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Status *
                    </label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as Appointment['status']})} className="w-full rounded-lg border-slate-200 text-sm">
                      <option>Scheduled</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                      <option>Pending Approval</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Appointment Info
                </h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Type *
                  </label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full rounded-lg border-slate-200 text-sm">
                    <option>Follow-up</option>
                    <option>Initial Consult</option>
                    <option>Check-up</option>
                    <option>Emergency Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Specialty *
                  </label>
                  <input type="text" value={formData.specialty} onChange={e => setFormData({...formData, specialty: e.target.value})} className="w-full rounded-lg border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Provider *
                  </label>
                  <select value={formData.doctorId} onChange={e => setFormData({...formData, doctorId: e.target.value})} className="w-full rounded-lg border-slate-200 text-sm">
                    {staffMembers.filter(s => s.role === 'Doctor').map(doc => <option key={doc.id} value={doc.id}>
                          {doc.name}
                        </option>)}
                  </select>
                </div>
              </div>
            </div>}

          {activeTab === 'patient' && <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Patient Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Patient *
                  </label>
                  <select value={formData.patientId} onChange={e => {
                    const patient = patients.find(p => p.id === e.target.value);
                    setFormData({...formData, patientId: e.target.value, patientName: patient?.name || ''});
                  }} className="w-full rounded-lg border-slate-200 text-sm">
                    <option value="">Select Patient...</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>
            </div>}

          {activeTab === 'notes' && <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Clinical Notes
              </h3>
              <textarea rows={6} className="w-full rounded-lg border-slate-200 text-sm" placeholder="Add appointment notes here..."></textarea>
            </div>}

          {activeTab === 'history' && <div className="text-center py-12 text-slate-500">
              {isCreateMode ? 'History will be available after scheduling' : 'No previous appointment history found.'}
            </div>}
        </div>
      </div>
    </div>;
}
