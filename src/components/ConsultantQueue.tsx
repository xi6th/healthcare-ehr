import React from 'react';
import { queueItems } from '@/data/mock';
import { Clock, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
export function ConsultantQueue() {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'High':
        return <AlertCircle className="w-4 h-4 text-rose" />;
      case 'Medium':
        return <Clock className="w-4 h-4 text-amber" />;
      case 'Low':
        return <CheckCircle2 className="w-4 h-4 text-forest-3" />;
      default:
        return null;
    }
  };
  return <div className="bg-surface rounded-xl border border-line shadow-sm overflow-hidden">
      <div className="p-6 border-b border-line flex justify-between items-center">
        <h3 className="text-lg font-semibold text-fg">
          Consultant Review Queue
        </h3>
        <span className="bg-surface-2 text-fg-muted px-2 py-1 rounded-full text-xs font-medium">
          {queueItems.length} Pending
        </span>
      </div>

      <div className="divide-y divide-line">
        {queueItems.map((item, index) => <motion.div key={item.id} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: index * 0.1
      }} className="p-4 hover:bg-surface-2 transition-colors cursor-pointer flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${item.priority === 'High' ? 'bg-rose' : item.priority === 'Medium' ? 'bg-amber' : 'bg-forest'}`} />

              <div>
                <h4 className="text-sm font-medium text-fg">
                  {item.patientName}
                </h4>
                <p className="text-xs text-fg-muted">
                  {item.requestType} • {item.requester}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  {getPriorityIcon(item.priority)}
                  <span className="text-xs font-medium text-fg">
                    {item.priority}
                  </span>
                </div>
                <p className="text-xs text-fg-subtle">
                  Waited {item.timeWaited}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-fg-subtle group-hover:text-fg-muted transition-colors" />
            </div>
          </motion.div>)}
      </div>

      <div className="p-3 bg-surface-2 text-center">
        <button className="text-xs font-medium text-fg-muted hover:text-fg transition-colors">
          View All Requests
        </button>
      </div>
    </div>;
}