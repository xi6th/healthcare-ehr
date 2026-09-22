import React from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';
import { currentUser } from '@/data/mock';
import { useMonitoring } from '@/contexts/MonitoringContext';
export function Messages() {
  const { messages } = useMonitoring();

  return <div className="h-[calc(100vh-8rem)] flex bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Sidebar List */}
      <div className="w-80 border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search messages..." className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 text-sm transition-all" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {messages.map(msg => <div key={msg.id} className="p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition-colors">
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-slate-900 text-sm">
                  {msg.sender}
                </span>
                <span className="text-xs text-slate-400">{msg.timestamp}</span>
              </div>
              <p className="text-xs text-blue-600 mb-1">{msg.senderRole}</p>
              <p className="text-sm text-slate-600 line-clamp-1">
                {msg.content}
              </p>
            </div>)}
          {/* Mock additional conversations */}
          <div className="p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition-colors bg-blue-50/50">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-slate-900 text-sm">
                Dr. House
              </span>
              <span className="text-xs text-slate-400">09:15 AM</span>
            </div>
            <p className="text-xs text-blue-600 mb-1">Diagnostician</p>
            <p className="text-sm text-slate-600 line-clamp-1 font-medium">
              Re: Patient Emily Davis - Critical Update
            </p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
              DH
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Dr. House</h3>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          <div className="flex justify-center">
            <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
              Today
            </span>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-500">
              DH
            </div>
            <div className="max-w-[70%]">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-800">
                  Patient Emily Davis (MRN-11234) is showing signs of
                  respiratory failure. SpO2 dropped to 88% briefly.
                </p>
              </div>
              <span className="text-xs text-slate-400 mt-1 block">
                09:15 AM
              </span>
            </div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <img src={currentUser.avatar} alt="Me" className="w-8 h-8 rounded-full flex-shrink-0" />
            <div className="max-w-[70%]">
              <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none shadow-sm text-white">
                <p className="text-sm">
                  I see the alert. I&apos;m reviewing her latest blood gas results
                  now. Has the nebulizer treatment started?
                </p>
              </div>
              <span className="text-xs text-slate-400 mt-1 block text-right">
                09:17 AM
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-500">
              DH
            </div>
            <div className="max-w-[70%]">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-800">
                  Yes, started 10 mins ago. No significant improvement yet.
                  Considering IV steroids.
                </p>
              </div>
              <span className="text-xs text-slate-400 mt-1 block">
                09:18 AM
              </span>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input type="text" placeholder="Type a message..." className="flex-1 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 rounded-lg px-4 py-2 text-sm transition-all" />
            <button className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>;
}