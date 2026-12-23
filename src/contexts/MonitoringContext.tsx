'use client'

import React, { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import {
  Patient,
  Appointment,
  Order,
  LabResult,
  TreatmentPlan,
  Message,
  Staff,
  Role,
  patients as initialPatients,
  appointments as initialAppointments,
  orders as initialOrders,
  labResults as initialLabResults,
  treatmentPlans as initialTreatmentPlans,
  messages as initialMessages,
  staffMembers as initialStaff,
  roles as initialRoles,
  bloodDonors as initialDonors
} from '@/data/mock';
import type { BloodDonor } from '@/lib/bloodMatch';

interface MonitoringContextType {
  // Patients
  patients: Patient[];
  monitoredPatients: Patient[];
  addToMonitoring: (patientId: string) => void;
  removeFromMonitoring: (patientId: string) => void;
  updatePatient: (patient: Patient) => void;
  addPatient: (patient: Patient) => void;
  deletePatient: (patientId: string) => void;
  updateVitals: (patientId: string, vitals: any) => void;

  // Appointments
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (appointment: Appointment) => void;
  deleteAppointment: (appointmentId: string) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  deleteOrder: (orderId: string) => void;

  // Lab Results
  labResults: LabResult[];
  addLabResult: (labResult: LabResult) => void;
  updateLabResult: (labResult: LabResult) => void;
  deleteLabResult: (labResultId: string) => void;

  // Treatment Plans
  treatmentPlans: TreatmentPlan[];
  addTreatmentPlan: (plan: TreatmentPlan) => void;
  updateTreatmentPlan: (plan: TreatmentPlan) => void;
  deleteTreatmentPlan: (planId: string) => void;

  // Messages
  messages: Message[];
  addMessage: (message: Message) => void;
  updateMessage: (message: Message) => void;
  deleteMessage: (messageId: string) => void;

  // Staff
  staffMembers: Staff[];
  addStaff: (staff: Staff) => void;
  updateStaff: (staff: Staff) => void;
  deleteStaff: (staffId: string) => void;

  // Blood donor register
  bloodDonors: BloodDonor[];
  addBloodDonor: (donor: BloodDonor) => void;
  updateBloodDonor: (donor: BloodDonor) => void;
  deleteBloodDonor: (donorId: string) => void;

  // Roles
  roles: Role[];
  addRole: (role: Role) => void;
  updateRole: (role: Role) => void;
  deleteRole: (roleId: string) => void;
}

const MonitoringContext = createContext<MonitoringContextType | undefined>(undefined);

// Helper function for localStorage with SSR safety
const getFromLocalStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// Helper function for saving to localStorage
const saveToLocalStorage = (key: string, data: any) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Failed to save ${key} to localStorage:`, error);
  }
};

export function MonitoringProvider({ children }: { children: ReactNode }) {
  // Saved records live in localStorage, which the server can't see. Draw the app only in the
  // browser, so the server's seed data is never left showing in place of what was saved.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // Patients state with localStorage
  const [patients, setPatients] = useState<Patient[]>(() =>
    getFromLocalStorage('ehr_patients', initialPatients)
  );
  const monitoredPatients = patients.filter(p => p.isMonitored);

  // Appointments state with localStorage
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    getFromLocalStorage('ehr_appointments', initialAppointments)
  );

  // Orders state with localStorage
  const [orders, setOrders] = useState<Order[]>(() =>
    getFromLocalStorage('ehr_orders', initialOrders)
  );

  // Lab Results state with localStorage
  const [labResults, setLabResults] = useState<LabResult[]>(() =>
    getFromLocalStorage('ehr_lab_results', initialLabResults)
  );

  // Treatment Plans state with localStorage
  const [treatmentPlans, setTreatmentPlans] = useState<TreatmentPlan[]>(() =>
    getFromLocalStorage('ehr_treatment_plans', initialTreatmentPlans)
  );

  // Messages state with localStorage
  const [messages, setMessages] = useState<Message[]>(() =>
    getFromLocalStorage('ehr_messages', initialMessages)
  );

  // Staff state with localStorage
  const [staffMembers, setStaffMembers] = useState<Staff[]>(() =>
    getFromLocalStorage('ehr_staff', initialStaff)
  );

  // Roles state with localStorage
  const [roles, setRoles] = useState<Role[]>(() =>
    getFromLocalStorage('ehr_roles', initialRoles)
  );

  const [bloodDonors, setBloodDonors] = useState<BloodDonor[]>(() =>
    getFromLocalStorage('ehr_blood_donors', initialDonors)
  );
  useEffect(() => {
    saveToLocalStorage('ehr_blood_donors', bloodDonors);
  }, [bloodDonors]);
  const addBloodDonor = (donor: BloodDonor) => setBloodDonors(prev => [...prev, donor]);
  const updateBloodDonor = (donor: BloodDonor) => setBloodDonors(prev => prev.map(d => d.id === donor.id ? donor : d));
  const deleteBloodDonor = (donorId: string) => setBloodDonors(prev => prev.filter(d => d.id !== donorId));

  // Persist all data to localStorage when it changes
  useEffect(() => {
    saveToLocalStorage('ehr_patients', patients);
  }, [patients]);

  useEffect(() => {
    saveToLocalStorage('ehr_appointments', appointments);
  }, [appointments]);

  useEffect(() => {
    saveToLocalStorage('ehr_orders', orders);
  }, [orders]);

  useEffect(() => {
    saveToLocalStorage('ehr_lab_results', labResults);
  }, [labResults]);

  useEffect(() => {
    saveToLocalStorage('ehr_treatment_plans', treatmentPlans);
  }, [treatmentPlans]);

  useEffect(() => {
    saveToLocalStorage('ehr_messages', messages);
  }, [messages]);

  useEffect(() => {
    saveToLocalStorage('ehr_staff', staffMembers);
  }, [staffMembers]);

  useEffect(() => {
    saveToLocalStorage('ehr_roles', roles);
  }, [roles]);

  // Patient methods
  const addToMonitoring = (patientId: string) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, isMonitored: true } : p));
  };

  const removeFromMonitoring = (patientId: string) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, isMonitored: false } : p));
  };

  const updatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  const addPatient = (newPatient: Patient) => {
    setPatients(prev => [...prev, newPatient]);
  };

  const deletePatient = (patientId: string) => {
    setPatients(prev => prev.filter(p => p.id !== patientId));
  };

  const updateVitals = (patientId: string, vitals: any) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, vitals: { ...p.vitals, ...vitals } } : p));
  };

  // Appointment methods
  const addAppointment = (appointment: Appointment) => {
    setAppointments(prev => [...prev, appointment]);
  };

  const updateAppointment = (appointment: Appointment) => {
    setAppointments(prev => prev.map(a => a.id === appointment.id ? appointment : a));
  };

  const deleteAppointment = (appointmentId: string) => {
    setAppointments(prev => prev.filter(a => a.id !== appointmentId));
  };

  // Order methods
  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const updateOrder = (order: Order) => {
    setOrders(prev => prev.map(o => o.id === order.id ? order : o));
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  // Lab Result methods
  const addLabResult = (labResult: LabResult) => {
    setLabResults(prev => [...prev, labResult]);
  };

  const updateLabResult = (labResult: LabResult) => {
    setLabResults(prev => prev.map(l => l.id === labResult.id ? labResult : l));
  };

  const deleteLabResult = (labResultId: string) => {
    setLabResults(prev => prev.filter(l => l.id !== labResultId));
  };

  // Treatment Plan methods
  const addTreatmentPlan = (plan: TreatmentPlan) => {
    setTreatmentPlans(prev => [...prev, plan]);
  };

  const updateTreatmentPlan = (plan: TreatmentPlan) => {
    setTreatmentPlans(prev => prev.map(p => p.id === plan.id ? plan : p));
  };

  const deleteTreatmentPlan = (planId: string) => {
    setTreatmentPlans(prev => prev.filter(p => p.id !== planId));
  };

  // Message methods
  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };

  const updateMessage = (message: Message) => {
    setMessages(prev => prev.map(m => m.id === message.id ? message : m));
  };

  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.filter(m => m.id !== messageId));
  };

  // Staff methods
  const addStaff = (staff: Staff) => {
    setStaffMembers(prev => [...prev, staff]);
  };

  const updateStaff = (staff: Staff) => {
    setStaffMembers(prev => prev.map(s => s.id === staff.id ? staff : s));
  };

  const deleteStaff = (staffId: string) => {
    setStaffMembers(prev => prev.filter(s => s.id !== staffId));
  };

  // Role methods
  const addRole = (role: Role) => {
    setRoles(prev => [...prev, role]);
  };

  const updateRole = (role: Role) => {
    setRoles(prev => prev.map(r => r.id === role.id ? role : r));
  };

  const deleteRole = (roleId: string) => {
    setRoles(prev => prev.filter(r => r.id !== roleId));
  };

  // Simulate live vitals updates for monitored patients
  useEffect(() => {
    const interval = setInterval(() => {
      setPatients(prev => prev.map(patient => {
        if (!patient.isMonitored) return patient;
        // Simulate slight fluctuations
        const hrChange = Math.floor(Math.random() * 5) - 2;
        const spo2Change = Math.random() > 0.7 ? Math.floor(Math.random() * 3) - 1 : 0;
        const tempChange = Math.random() * 0.2 - 0.1;
        const rrChange = Math.floor(Math.random() * 3) - 1;
        const [sys, dia] = patient.vitals.bp.split('/').map(Number);
        const newSys = sys + (Math.floor(Math.random() * 5) - 2);
        const newDia = dia + (Math.floor(Math.random() * 3) - 1);
        return {
          ...patient,
          vitals: {
            ...patient.vitals,
            hr: Math.max(40, Math.min(180, patient.vitals.hr + hrChange)),
            spo2: Math.max(85, Math.min(100, patient.vitals.spo2 + spo2Change)),
            temp: Number((patient.vitals.temp + tempChange).toFixed(1)),
            rr: Math.max(8, Math.min(40, patient.vitals.rr + rrChange)),
            bp: `${newSys}/${newDia}`,
            lastUpdated: 'Live'
          }
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [patients]);

  return (
    <MonitoringContext.Provider
      value={{
        // Patients
        patients,
        monitoredPatients,
        addToMonitoring,
        removeFromMonitoring,
        updatePatient,
        addPatient,
        deletePatient,
        updateVitals,

        // Appointments
        appointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,

        // Orders
        orders,
        addOrder,
        updateOrder,
        deleteOrder,

        // Lab Results
        labResults,
        addLabResult,
        updateLabResult,
        deleteLabResult,

        // Treatment Plans
        treatmentPlans,
        addTreatmentPlan,
        updateTreatmentPlan,
        deleteTreatmentPlan,

        // Messages
        messages,
        addMessage,
        updateMessage,
        deleteMessage,

        // Staff
        staffMembers,
        addStaff,
        updateStaff,
        deleteStaff,

        // Blood donor register
        bloodDonors,
        addBloodDonor,
        updateBloodDonor,
        deleteBloodDonor,

        // Roles
        roles,
        addRole,
        updateRole,
        deleteRole
      }}
    >
      {ready ? children : null}
    </MonitoringContext.Provider>
  );
}

export function useMonitoring() {
  const context = useContext(MonitoringContext);
  if (context === undefined) {
    throw new Error('useMonitoring must be used within a MonitoringProvider');
  }
  return context;
}
