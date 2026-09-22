import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { User, Award, Calendar, Users, Activity, Save, X, ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Staff } from '@/data/mock';

const DEFAULT_STAFF: Staff = {
  id: '',
  name: '',
  role: 'Doctor',
  department: '',
  email: '',
  phone: '',
  status: 'Active',
  avatar: 'https://i.pravatar.cc/150?img=33',
  credentials: [],
  specialty: '',
  joinedDate: new Date().toISOString().split('T')[0]
};

export function StaffEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { staffMembers, addStaff, updateStaff } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingStaff = staffMembers.find(s => s.id === id);

  const [formData, setFormData] = useState<Staff>(
    isCreateMode ? DEFAULT_STAFF : (existingStaff || staffMembers[0])
  );

  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'credentials', label: 'Credentials', icon: Award },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'assignments', label: 'Assignments', icon: Users },
    { id: 'performance', label: 'Performance', icon: Activity }
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newStaff: Staff = {
        ...formData,
        id: Date.now().toString(),
        credentials: formData.credentials.filter(c => c.trim() !== '')
      };
      addStaff(newStaff);
    } else {
      updateStaff({
        ...formData,
        credentials: formData.credentials.filter(c => c.trim() !== '')
      });
    }
    router.push('/staff');
  };

  const updateField = (field: keyof Staff, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addCredential = () => {
    setFormData(prev => ({
      ...prev,
      credentials: [...prev.credentials, '']
    }));
  };

  const updateCredential = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      credentials: prev.credentials.map((c, i) => i === index ? value : c)
    }));
  };

  const removeCredential = (index: number) => {
    setFormData(prev => ({
      ...prev,
      credentials: prev.credentials.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/staff')}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Staff Member' : formData.name}
            </h1>
            <p className="text-slate-500 text-sm">
              {formData.role} • {formData.department}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/staff')}
            className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" /> {isCreateMode ? 'Add Staff' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Personal Information
                </h3>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={formData.avatar}
                    alt={formData.name || 'Staff'}
                    className="w-20 h-20 rounded-full object-cover border-2 border-slate-200"
                  />
                  <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
                    Change Photo
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => updateField('role', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Doctor</option>
                      <option>Nurse</option>
                      <option>Admin</option>
                      <option>Specialist</option>
                      <option>Technician</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => updateField('department', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Emergency"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => updateField('status', e.target.value as Staff['status'])}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Active</option>
                      <option>On Leave</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Specialty
                    </label>
                    <input
                      type="text"
                      value={formData.specialty || ''}
                      onChange={(e) => updateField('specialty', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Cardiology"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Joined Date
                    </label>
                    <input
                      type="date"
                      value={formData.joinedDate}
                      onChange={(e) => updateField('joinedDate', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 border-b pb-2">
                  Contact Info
                </h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="john.doe@hospital.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 border-b pb-2">
                Licenses & Certifications
              </h3>
              <div className="space-y-2">
                {formData.credentials.map((cred, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={cred}
                      onChange={(e) => updateCredential(idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder={`Credential ${idx + 1}`}
                    />
                    <button
                      onClick={() => removeCredential(idx)}
                      className="text-red-500 hover:text-red-700 px-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={addCredential}
                className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Credential
              </button>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="text-center py-12 text-slate-500">
              Schedule management placeholder
            </div>
          )}

          {activeTab === 'assignments' && (
            <div className="text-center py-12 text-slate-500">
              Patient assignments placeholder
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="text-center py-12 text-slate-500">
              Performance metrics placeholder
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
