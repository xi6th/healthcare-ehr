import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Search, Plus, Activity, Bed, User, Download, Edit, Trash2, CheckSquare, Square, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { FilterDropdown } from '@/components/FilterDropdown';
import { SortDropdown } from '@/components/SortDropdown';
export function Patients() {
  const router = useRouter();
  const {
    patients,
    addToMonitoring,
    removeFromMonitoring,
    deletePatient
  } = useMonitoring();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('name-asc');
  const [selectedPatients, setSelectedPatients] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const filteredPatients = useMemo(() => patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.mrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilters.length === 0 || activeFilters.includes(p.admissionStatus);
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'date-new':
        return new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime();
      case 'date-old':
        return new Date(a.admissionDate).getTime() - new Date(b.admissionDate).getTime();
      default:
        return 0;
    }
  }), [patients, searchTerm, activeFilters, sortBy]);

  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredPatients.slice(startIndex, endIndex);
  }, [filteredPatients, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeFilters, sortBy]);

  const toggleMonitoring = (e: React.MouseEvent, patientId: string, isMonitored: boolean) => {
    e.stopPropagation();
    if (isMonitored) {
      removeFromMonitoring(patientId);
    } else {
      addToMonitoring(patientId);
    }
  };

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatients(prev =>
      prev.includes(patientId)
        ? prev.filter(id => id !== patientId)
        : [...prev, patientId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPatients.length === filteredPatients.length) {
      setSelectedPatients([]);
    } else {
      setSelectedPatients(filteredPatients.map(p => p.id));
    }
  };

  const handleBulkEdit = () => {
    if (selectedPatients.length === 1) {
      router.push(`/patients/${selectedPatients[0]}/edit`);
    } else {
      alert('Please select exactly one patient to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedPatients.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedPatients.length} patient(s)?`)) {
      selectedPatients.forEach(id => deletePatient(id));
      setSelectedPatients([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedPatients.length > 0
      ? filteredPatients.filter(p => selectedPatients.includes(p.id))
      : filteredPatients;

    const csv = [
      ['Name', 'MRN', 'Status', 'Department', 'Admission Status'].join(','),
      ...dataToExport.map(p => [p.name, p.mrn, p.status, p.department, p.admissionStatus].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patients.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filterOptions = [{
    id: 'Hospitalized',
    label: 'Hospitalized'
  }, {
    id: 'Outpatient',
    label: 'Outpatient'
  }, {
    id: 'ICU',
    label: 'ICU'
  }, {
    id: 'Discharged',
    label: 'Discharged'
  }];
  const sortOptions = [{
    id: 'name-asc',
    label: 'Name (A-Z)'
  }, {
    id: 'name-desc',
    label: 'Name (Z-A)'
  }, {
    id: 'date-new',
    label: 'Date (Newest)'
  }, {
    id: 'date-old',
    label: 'Date (Oldest)'
  }];
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Records</h1>
          <p className="text-slate-500 text-sm">
            Manage patient data, admissions, and monitoring status
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search patients..." className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>

          <FilterDropdown options={filterOptions} selected={activeFilters} onChange={setActiveFilters} />

          <SortDropdown options={sortOptions} selected={sortBy} onChange={setSortBy} />

          <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>

          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>

          <button onClick={() => router.push('/patients/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add Patient
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedPatients.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedPatients.length} selected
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

      {/* Patient List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700 w-12">
                  <button onClick={handleSelectAll} className="text-slate-400 hover:text-slate-600 transition-colors" title={selectedPatients.length === filteredPatients.length ? 'Deselect all' : 'Select all'}>
                    {selectedPatients.length === filteredPatients.length && filteredPatients.length > 0 ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Patient
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Admission
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Status
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Department
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Monitoring
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedPatients.map(patient => <motion.tr key={patient.id} initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} onClick={() => router.push(`/patients/${patient.id}/edit`)} className={`hover:bg-slate-50 transition-colors cursor-pointer group ${selectedPatients.includes(patient.id) ? 'bg-blue-50' : ''}`}>
                  <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                    <button onClick={() => handleSelectPatient(patient.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                      {selectedPatients.includes(patient.id) ? (
                        <CheckSquare className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={patient.photoUrl} alt={patient.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                      <div>
                        <p className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                          {patient.name}
                        </p>
                        <p className="text-xs text-slate-500 font-mono">
                          {patient.mrn}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {patient.admissionStatus === 'Hospitalized' && <Bed className="w-4 h-4 text-blue-500" />}
                      {patient.admissionStatus === 'ICU' && <Activity className="w-4 h-4 text-red-500" />}
                      {patient.admissionStatus === 'Outpatient' && <User className="w-4 h-4 text-green-500" />}
                      <span className="text-slate-700">
                        {patient.admissionStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${patient.status === 'Critical' ? 'bg-red-100 text-red-800' : patient.status === 'Monitoring' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {patient.department}
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={e => toggleMonitoring(e, patient.id, patient.isMonitored)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${patient.isMonitored ? 'bg-blue-600' : 'bg-slate-200'}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${patient.isMonitored ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                    <span className="ml-2 text-xs text-slate-500">
                      {patient.isMonitored ? 'Active' : 'Off'}
                    </span>
                  </td>
                </motion.tr>)}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {filteredPatients.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span>Showing</span>
              <span className="font-medium text-slate-900">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>
              <span>to</span>
              <span className="font-medium text-slate-900">
                {Math.min(currentPage * itemsPerPage, filteredPatients.length)}
              </span>
              <span>of</span>
              <span className="font-medium text-slate-900">{filteredPatients.length}</span>
              <span>patients</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Items Per Page Selector */}
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="10">10 per page</option>
                <option value="20">20 per page</option>
                <option value="50">50 per page</option>
              </select>

              {/* Page Navigation */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`min-w-[36px] h-9 px-3 rounded-lg text-sm font-medium transition-colors ${
                          currentPage === pageNum
                            ? 'bg-blue-600 text-white'
                            : 'border border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>;
}