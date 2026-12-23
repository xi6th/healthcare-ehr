import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AdminDashboard } from './AdminDashboard';
import { DoctorDashboard } from '@/portals/doctor/DoctorDashboard';
import { NurseDashboard } from '@/portals/nurse/NurseDashboard';
import { ReceptionistDashboard } from '@/portals/receptionist/ReceptionistDashboard';
import { PatientDashboard } from '@/portals/patient/PatientDashboard';

export function Insights() {
  const { user } = useAuth();

  // Route to role-specific dashboard
  switch (user?.role) {
    case 'admin': return <AdminDashboard />;
    case 'nurse': return <NurseDashboard />;
    case 'receptionist': return <ReceptionistDashboard />;
    case 'patient': return <PatientDashboard />;
    default: return <DoctorDashboard />;
  }
}
