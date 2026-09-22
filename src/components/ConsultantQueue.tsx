import React from 'react';
import { queueItems } from '@/data/mock';
import { Clock, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
export function ConsultantQueue() {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'High':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'Medium':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'Low':
        return <CheckCircle2 className="w-4 h-4 text-blue-500" />;
      default:
        return null;
    }
  };
  return <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">
          Consultant Review Queue
        </h3>
        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs font-medium">
          {queueItems.length} Pending
        </span>
      </div>

      <div className="divide-y divide-slate-50">
        {queueItems.map((item, index) => <motion.div key={item.id} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: index * 0.1
      }} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${item.priority === 'High' ? 'bg-red-500' : item.priority === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'}`} />

              <div>
                <h4 className="text-sm font-medium text-slate-900">
                  {item.patientName}
                </h4>
                <p className="text-xs text-slate-500">
                  {item.requestType} • {item.requester}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  {getPriorityIcon(item.priority)}
                  <span className="text-xs font-medium text-slate-700">
                    {item.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Waited {item.timeWaited}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
            </div>
          </motion.div>)}
      </div>

      <div className="p-3 bg-slate-50 text-center">
        <button className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
          View All Requests
        </button>
      </div>
    </div>;
}