import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, Plus, Clock, CheckCircle, AlertCircle, Activity, Edit, Download, Trash2, CheckSquare, Square, ChevronLeft, ChevronRight } from 'lucide-react';
import { patients } from '@/data/mock';
import { useMonitoring } from '@/contexts/MonitoringContext';

export function Orders() {
  const router = useRouter();
  const { deleteOrder } = useMonitoring();
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const orders = [{
    id: 1,
    type: 'Lab',
    name: 'CBC with Diff',
    patient: 'Sarah Jenkins',
    priority: 'Routine',
    status: 'Pending',
    date: 'Oct 24, 10:30 AM'
  }, {
    id: 2,
    type: 'Imaging',
    name: 'Chest X-Ray',
    patient: 'Emily Davis',
    priority: 'STAT',
    status: 'In Progress',
    date: 'Oct 24, 11:15 AM'
  }, {
    id: 3,
    type: 'Medication',
    name: 'Lisinopril 10mg',
    patient: 'Robert Chen',
    priority: 'Routine',
    status: 'Completed',
    date: 'Oct 23, 09:00 AM'
  }];

  const filteredOrders = useMemo(() => {
    return orders.filter(order =>
      order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [orders, searchTerm]);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrders(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(o => o.id.toString()));
    }
  };

  const handleBulkEdit = () => {
    if (selectedOrders.length === 1) {
      router.push(`/orders/${selectedOrders[0]}/edit`);
    } else {
      alert('Please select exactly one order to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedOrders.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedOrders.length} order(s)?`)) {
      selectedOrders.forEach(id => deleteOrder(id));
      setSelectedOrders([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedOrders.length > 0
      ? filteredOrders.filter(o => selectedOrders.includes(o.id.toString()))
      : filteredOrders;

    const csv = [
      ['Order Name', 'Type', 'Patient', 'Priority', 'Status', 'Date'].join(','),
      ...dataToExport.map(o => [o.name, o.type, o.patient, o.priority, o.status, o.date].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-500 text-sm">
            Manage labs, imaging, and procedures
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>
          <button onClick={() => router.push('/orders/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> New Order
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedOrders.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedOrders.length} selected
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

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="flex gap-2">
          {['All', 'Labs', 'Imaging', 'Meds', 'Consults'].map(filter => <button key={filter} className="px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-600">
              {filter}
            </button>)}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700 w-12">
                <button onClick={handleSelectAll} className="text-slate-400 hover:text-slate-600 transition-colors" title={selectedOrders.length === filteredOrders.length ? 'Deselect all' : 'Select all'}>
                  {selectedOrders.length === filteredOrders.length && filteredOrders.length > 0 ? (
                    <CheckSquare className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </button>
              </th>
              <th className="px-6 py-4 font-semibold text-slate-700">
                Order Details
              </th>
              <th className="px-6 py-4 font-semibold text-slate-700">
                Patient
              </th>
              <th className="px-6 py-4 font-semibold text-slate-700">
                Priority
              </th>
              <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedOrders.map(order => <tr key={order.id} onClick={() => router.push(`/orders/${order.id}/edit`)} className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedOrders.includes(order.id.toString()) ? 'bg-blue-50' : ''}`}>
                <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                  <button onClick={() => handleSelectOrder(order.id.toString())} className="text-slate-400 hover:text-slate-600 transition-colors">
                    {selectedOrders.includes(order.id.toString()) ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-slate-900">{order.name}</p>
                    <p className="text-xs text-slate-500">{order.type}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-900">{order.patient}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.priority === 'STAT' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-600'}`}>
                    {order.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {order.status === 'Completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                    {order.status === 'Pending' && <Clock className="w-4 h-4 text-amber-500" />}
                    {order.status === 'In Progress' && <Activity className="w-4 h-4 text-blue-500" />}
                    <span className="text-slate-700">{order.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500">{order.date}</td>
              </tr>)}
          </tbody>
        </table>

        {/* Pagination Controls */}
        {filteredOrders.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span>Showing</span>
              <span className="font-medium text-slate-900">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>
              <span>to</span>
              <span className="font-medium text-slate-900">
                {Math.min(currentPage * itemsPerPage, filteredOrders.length)}
              </span>
              <span>of</span>
              <span className="font-medium text-slate-900">{filteredOrders.length}</span>
              <span>orders</span>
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
    </div>;
}
