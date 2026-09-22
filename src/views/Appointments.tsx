import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, User, CheckCircle, XCircle, Plus, Edit, Trash2, Download, CheckSquare, Square } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
export function Appointments() {
  const router = useRouter();
  const { appointments, deleteAppointment } = useMonitoring();
  const [selectedAppointments, setSelectedAppointments] = useState<string[]>([]);

  const handleSelectAppointment = (appointmentId: string) => {
    setSelectedAppointments(prev =>
      prev.includes(appointmentId)
        ? prev.filter(id => id !== appointmentId)
        : [...prev, appointmentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedAppointments.length === appointments.length) {
      setSelectedAppointments([]);
    } else {
      setSelectedAppointments(appointments.map(a => a.id));
    }
  };

  const handleBulkEdit = () => {
    if (selectedAppointments.length === 1) {
      router.push(`/appointments/${selectedAppointments[0]}/edit`);
    } else {
      alert('Please select exactly one appointment to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedAppointments.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedAppointments.length} appointment(s)?`)) {
      selectedAppointments.forEach(id => deleteAppointment(id));
      setSelectedAppointments([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedAppointments.length > 0
      ? appointments.filter(a => selectedAppointments.includes(a.id))
      : appointments;

    const csv = [
      ['Patient', 'Doctor', 'Date', 'Time', 'Type', 'Status'].join(','),
      ...dataToExport.map(a => [a.patientName, a.doctorName, a.date, a.time, a.type, a.status].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'appointments.csv';
    a.click();
    URL.revokeObjectURL(url);
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
          <p className="text-slate-500 text-sm">
            Schedule and manage patient consultations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>
          <button onClick={() => router.push('/appointments/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            New Appointment
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedAppointments.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedAppointments.length} selected
                </span>
                <button onClick={handleBulkEdit} className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Edit selected">
                  <Edit className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
                <button onClick={handleBulkDelete} className="bg-white border border-red-200 text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Delete selected">
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {/* Calendar Header */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button onClick={handleSelectAll} className="text-slate-400 hover:text-slate-600 transition-colors" title={selectedAppointments.length === appointments.length ? 'Deselect all' : 'Select all'}>
                {selectedAppointments.length === appointments.length && appointments.length > 0 ? (
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                ) : (
                  <Square className="w-5 h-5" />
                )}
              </button>
              <h2 className="font-semibold text-slate-800">October 2023</h2>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm border border-slate-200 rounded-md hover:bg-slate-50">
                Day
              </button>
              <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 border border-blue-100 rounded-md font-medium">
                Week
              </button>
              <button className="px-3 py-1 text-sm border border-slate-200 rounded-md hover:bg-slate-50">
                Month
              </button>
            </div>
          </div>

          {/* Appointments List */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {appointments.map(apt => <div key={apt.id} className={`p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer ${selectedAppointments.includes(apt.id) ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-center gap-4 flex-1" onClick={() => router.push(`/appointments/${apt.id}/edit`)}>
                    <div onClick={e => e.stopPropagation()} className="flex items-center">
                      <button onClick={() => handleSelectAppointment(apt.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                        {selectedAppointments.includes(apt.id) ? (
                          <CheckSquare className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <div className="flex flex-col items-center justify-center w-16 h-16 bg-blue-50 rounded-lg text-blue-600">
                      <span className="text-xs font-bold uppercase">
                        {new Date(apt.date).toLocaleString('default', {
                      month: 'short'
                    })}
                      </span>
                      <span className="text-xl font-bold">
                        {new Date(apt.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {apt.patientName}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {apt.time} (
                          {apt.duration}m)
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" /> {apt.doctorName}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${apt.status === 'Scheduled' ? 'bg-green-100 text-green-700' : apt.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                    {apt.status}
                  </span>
                </div>)}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">
              Pending Requests
            </h3>
            <div className="space-y-4">
              {appointments.filter(a => a.status === 'Pending Approval').map(apt => <div key={apt.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm text-slate-900">
                        {apt.patientName}
                      </span>
                      <span className="text-xs text-slate-500">{apt.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">
                      {apt.type} - {apt.specialty}
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-green-500 hover:bg-green-600 text-white text-xs py-1.5 rounded flex items-center justify-center gap-1 transition-colors">
                        <CheckCircle className="w-3 h-3" /> Approve
                      </button>
                      <button className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs py-1.5 rounded flex items-center justify-center gap-1 transition-colors">
                        <XCircle className="w-3 h-3" /> Decline
                      </button>
                    </div>
                  </div>)}
              {appointments.filter(a => a.status === 'Pending Approval').length === 0 && <p className="text-sm text-slate-400 text-center py-4">
                  No pending requests
                </p>}
            </div>
          </div>
        </div>
      </div>
    </div>;
}