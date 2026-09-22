import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FileText, Upload, Download, Search, Filter, CheckCircle, Clock, AlertCircle, Eye, Edit, Trash2, CheckSquare, Square, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
export function LabResults() {
  const router = useRouter();
  const { labResults, patients, deleteLabResult } = useMonitoring();
  const [selectedLabs, setSelectedLabs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Join lab results with their patient for display
  const allLabs = useMemo(() => labResults.map(l => {
    const patient = patients.find(p => p.id === l.patientId);
    return {
      ...l,
      patientName: patient?.name ?? 'Unknown patient',
      mrn: patient?.mrn ?? '—'
    };
  }), [labResults, patients]);

  const filteredLabs = useMemo(() => {
    return allLabs.filter(lab =>
      lab.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lab.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allLabs, searchTerm]);

  const paginatedLabs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredLabs.slice(startIndex, endIndex);
  }, [filteredLabs, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredLabs.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleSelectLab = (labId: string) => {
    setSelectedLabs(prev =>
      prev.includes(labId)
        ? prev.filter(id => id !== labId)
        : [...prev, labId]
    );
  };

  const handleSelectAll = () => {
    if (selectedLabs.length === filteredLabs.length) {
      setSelectedLabs([]);
    } else {
      setSelectedLabs(filteredLabs.map(l => l.id));
    }
  };

  const handleBulkEdit = () => {
    if (selectedLabs.length === 1) {
      router.push(`/labs/${selectedLabs[0]}/edit`);
    } else {
      alert('Please select exactly one lab result to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedLabs.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedLabs.length} lab result(s)?`)) {
      selectedLabs.forEach(id => deleteLabResult(id));
      setSelectedLabs([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedLabs.length > 0
      ? filteredLabs.filter(l => selectedLabs.includes(l.id))
      : filteredLabs;

    const csv = [
      ['Test Name', 'Patient', 'MRN', 'Date', 'Status', 'Result'].join(','),
      ...dataToExport.map(l => [l.testName, l.patientName, l.mrn, l.date, l.status, l.value || '--'].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lab-results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Lab Results & Imaging
          </h1>
          <p className="text-slate-500 text-sm">
            Manage diagnostic tests and reports
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>
          <button onClick={() => router.push('/labs/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
            <Upload className="w-4 h-4" />
            Upload Results
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedLabs.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedLabs.length} selected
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

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient, test type..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Departments</option>
            <option>Pathology</option>
            <option>Radiology</option>
            <option>Hematology</option>
          </select>
          <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700 w-12">
                  <button onClick={handleSelectAll} className="text-slate-400 hover:text-slate-600 transition-colors" title={selectedLabs.length === filteredLabs.length ? 'Deselect all' : 'Select all'}>
                    {selectedLabs.length === filteredLabs.length && filteredLabs.length > 0 ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Test Name
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Patient
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">Date</th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Status
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedLabs.length > 0 ? paginatedLabs.map(lab => <motion.tr key={lab.id} initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} onClick={() => router.push(`/labs/${lab.id}/edit`)} className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedLabs.includes(lab.id) ? 'bg-blue-50' : ''}`}>
                    <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                      <button onClick={() => handleSelectLab(lab.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                        {selectedLabs.includes(lab.id) ? (
                          <CheckSquare className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {lab.testName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-medium">
                          {lab.patientName}
                        </span>
                        <span className="text-xs text-slate-500">
                          {lab.mrn}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{lab.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${lab.status === 'Completed' ? 'bg-green-100 text-green-700' : lab.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                        {lab.status === 'Completed' && <CheckCircle className="w-3 h-3" />}
                        {lab.status === 'Pending' && <Clock className="w-3 h-3" />}
                        {lab.status === 'Reviewed' && <Eye className="w-3 h-3" />}
                        {lab.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {lab.value ? <span className="text-slate-700 font-mono">
                          {lab.value}
                        </span> : <span className="text-slate-400 italic">--</span>}
                    </td>
                  </motion.tr>) : <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <FileText className="w-8 h-8 text-slate-300" />
                      <p>No lab results found matching your criteria</p>
                    </div>
                  </td>
                </tr>}
            </tbody>
          </table>

          {/* Pagination Controls */}
          {filteredLabs.length > 0 && (
            <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span>Showing</span>
                <span className="font-medium text-slate-900">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>
                <span>to</span>
                <span className="font-medium text-slate-900">
                  {Math.min(currentPage * itemsPerPage, filteredLabs.length)}
                </span>
                <span>of</span>
                <span className="font-medium text-slate-900">{filteredLabs.length}</span>
                <span>results</span>
              </div>

              <div className="flex items-center gap-2">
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

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>;
}