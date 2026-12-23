import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Heart, Droplets, Wind, AlertCircle, Maximize2, Minimize2, Clock, UserPlus, Sun, Moon } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { PatientDetailModal } from '@/components/PatientDetailModal';
import { useTheme } from '@/components/ui/theme';
import { revealThemeChange } from '@/components/ui/themeReveal';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Patient } from '@/data/mock';
// Mock data generator for sparklines
const generateSparklineData = () => {
  return Array.from({
    length: 20
  }, () => ({
    value: 60 + Math.random() * 40
  }));
};
export function LiveVitals() {
  const {
    monitoredPatients
  } = useMonitoring();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { theme, toggle } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const icuPatients = monitoredPatients.filter(p => p.admissionStatus === 'ICU' || p.status === 'Critical');
  const wardPatients = monitoredPatients.filter(p => p.admissionStatus !== 'ICU' && p.status !== 'Critical');
  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(e => {
        console.error(`Error attempting to enable fullscreen mode: ${e.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };
  // Handle ESC key
  useEffect(() => {
    const handleEsc = () => {
      if (document.fullscreenElement === null) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleEsc);
    return () => document.removeEventListener('fullscreenchange', handleEsc);
  }, []);
  // Live Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };
  // Fullscreen covers the app's header, so it takes the page colour and carries its own theme switch.
  const containerClass = isFullscreen ? 'fixed inset-0 z-50 bg-bg text-fg p-6 overflow-y-auto' : 'space-y-6';
  return <>
      <div className={containerClass}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className={`text-2xl font-bold flex items-center gap-2 text-fg`}>
              <Activity className="w-6 h-6 text-forest-3" />
              Live Vitals Monitoring
            </h1>
            <p className={`text-sm text-fg-muted`}>
              Real-time telemetry • {currentTime.toLocaleTimeString()}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-2 rounded-full">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-3 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-forest-3"></span>
              </span>
              <span className="text-xs font-medium text-fg-muted">
                Live Feed Active
              </span>
            </div>
            {isFullscreen && <button type="button" onClick={(e) => revealThemeChange(e, toggle)} aria-label="Switch theme" title="Switch theme" className="p-2 rounded-lg transition-colors hover:bg-surface-2 text-fg-muted">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>}
            <button onClick={toggleFullscreen} className="p-2 rounded-lg transition-colors hover:bg-surface-2 text-fg-muted" title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}>
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {monitoredPatients.length === 0 ? <div className="flex flex-col items-center justify-center h-96 bg-surface-2 rounded-xl border border-dashed border-line">
            <Activity className="w-16 h-16 text-fg-subtle mb-4" />
            <h3 className="text-lg font-semibold text-fg">
              No Patients Monitored
            </h3>
            <p className="text-fg-muted mb-6">
              Add hospitalized patients to monitoring from the Patients page.
            </p>
            <button className="bg-forest hover:bg-forest-2 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> Go to Patients
            </button>
          </div> : <>
            {/* ICU / Critical Section */}
            {icuPatients.length > 0 && <div className="mb-8">
                <h2 className="text-rose font-bold text-lg mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  ICU / EMERGENCY ATTENTION
                </h2>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {icuPatients.map(patient => <VitalsCard key={patient.id} patient={patient} isCritical={true} onClick={() => handlePatientClick(patient)} />)}
                </div>
              </div>}

            {/* General Ward Section */}
            {wardPatients.length > 0 && <div>
                <h2 className={`font-bold text-lg mb-4 text-fg`}>
                  General Ward Monitoring
                </h2>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {wardPatients.map(patient => <VitalsCard key={patient.id} patient={patient} isCritical={false} onClick={() => handlePatientClick(patient)} />)}
                </div>
              </div>}
          </>}
      </div>

      <PatientDetailModal patient={selectedPatient} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>;
}
function VitalsCard({
  patient,
  isCritical,
  onClick
}: {
  patient: Patient;
  isCritical: boolean;
  onClick: () => void;
}) {
  const cardBg = isCritical ? 'bg-rose-soft border-rose/25' : 'bg-surface border-line';
  const headerBg = isCritical ? 'bg-rose-soft/50 border-rose/25' : 'bg-surface-2/50 border-line';
  return <motion.div layout onClick={onClick} className={`rounded-xl border shadow-sm overflow-hidden cursor-pointer transition-all hover:shadow-md ${cardBg}`}>
      {/* Header */}
      <div className={`px-6 py-4 border-b flex justify-between items-center ${headerBg}`}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={patient.photoUrl} alt={patient.name} className={`w-12 h-12 rounded-full object-cover border-2 shadow-sm border-surface`} />
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface ${patient.status === 'Critical' ? 'bg-rose animate-pulse' : patient.status === 'Monitoring' ? 'bg-amber' : 'bg-forest-3'}`}></span>
          </div>
          <div>
            <h3 className={`font-bold text-fg`}>{patient.name}</h3>
            <p className={`text-xs text-fg-muted`}>
              {patient.mrn} • {patient.department}
            </p>
          </div>
        </div>
        <div className="text-right">
          {isCritical && <div className="flex items-center gap-1 text-rose text-sm font-bold mb-1 animate-pulse">
              <AlertCircle className="w-4 h-4" />
              CRITICAL
            </div>}
          <p className={`text-xs text-fg-muted flex items-center justify-end gap-1`}>
            <Clock className="w-3 h-3" /> Live
          </p>
        </div>
      </div>

      {/* Vitals Grid */}
      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <VitalMetric label="HR" unit="bpm" value={patient.vitals.hr} icon={Heart} color="text-rose" chartColor="#f43f5e" />
        <VitalMetric label="BP" unit="mmHg" value={patient.vitals.bp} icon={Activity} color="text-forest-3" chartColor="#3b82f6" />
        <VitalMetric label="SpO2" unit="%" value={patient.vitals.spo2} icon={Droplets} color="text-sky" chartColor="#06b6d4" alert={patient.vitals.spo2 < 95} />
        <VitalMetric label="RR" unit="bpm" value={patient.vitals.rr} icon={Wind} color="text-forest-3" chartColor="#10b981" />
      </div>
    </motion.div>;
}
function VitalMetric({
  label,
  unit,
  value,
  icon: Icon,
  color,
  chartColor,
  alert
}: any) {
  const valueColor = alert ? 'text-rose' : 'text-fg';
  return <div className="bg-surface/50 border-line rounded-lg p-3 border">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-xs font-medium text-fg-muted">
          {label} ({unit})
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className={`text-2xl font-bold ${valueColor}`}>{value}</span>
        <div className="h-8 w-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={generateSparklineData()}>
              <Area type="monotone" dataKey="value" stroke={chartColor} fill={chartColor} fillOpacity={0.1} strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>;
}