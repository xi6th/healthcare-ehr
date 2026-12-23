import React from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';
import { currentUser } from '@/data/mock';
import { useMonitoring } from '@/contexts/MonitoringContext';import { Input } from '@/components/ui/Field';

export function Messages() {
  const { messages } = useMonitoring();

  return <div className="h-[calc(100vh-8rem)] flex bg-surface rounded-xl border border-line shadow-sm overflow-hidden">
      {/* Sidebar List */}
      <div className="w-80 border-r border-line flex flex-col">
        <div className="p-4 border-b border-line">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
            <Input type="text" placeholder="Search messages..." className="pl-10" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {messages.map(msg => <div key={msg.id} className="p-4 hover:bg-surface-2 cursor-pointer border-b border-line transition-colors">
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-fg text-sm">
                  {msg.sender}
                </span>
                <span className="text-xs text-fg-subtle">{msg.timestamp}</span>
              </div>
              <p className="text-xs text-forest-3 mb-1">{msg.senderRole}</p>
              <p className="text-sm text-fg-muted line-clamp-1">
                {msg.content}
              </p>
            </div>)}
          {/* Mock additional conversations */}
          <div className="p-4 hover:bg-surface-2 cursor-pointer border-b border-line transition-colors bg-mint/50">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-fg text-sm">
                Dr. House
              </span>
              <span className="text-xs text-fg-subtle">09:15 AM</span>
            </div>
            <p className="text-xs text-forest-3 mb-1">Diagnostician</p>
            <p className="text-sm text-fg-muted line-clamp-1 font-medium">
              Re: Patient Emily Davis - Critical Update
            </p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-line flex justify-between items-center bg-surface">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-3 flex items-center justify-center text-fg-muted font-bold">
              DH
            </div>
            <div>
              <h3 className="font-bold text-fg">Dr. House</h3>
              <p className="text-xs text-forest-3 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-forest-3 rounded-full"></span>
                Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-2 rounded-lg transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-2 rounded-lg transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-2 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-surface-2/50">
          <div className="flex justify-center">
            <span className="text-xs text-fg-subtle bg-surface-2 px-3 py-1 rounded-full">
              Today
            </span>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-3 flex-shrink-0 flex items-center justify-center text-xs font-bold text-fg-muted">
              DH
            </div>
            <div className="max-w-[70%]">
              <div className="bg-surface p-3 rounded-2xl rounded-tl-none border border-line shadow-sm">
                <p className="text-sm text-fg">
                  Patient Emily Davis (MRN-11234) is showing signs of
                  respiratory failure. SpO2 dropped to 88% briefly.
                </p>
              </div>
              <span className="text-xs text-fg-subtle mt-1 block">
                09:15 AM
              </span>
            </div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <img src={currentUser.avatar} alt="Me" className="w-8 h-8 rounded-full flex-shrink-0" />
            <div className="max-w-[70%]">
              <div className="bg-forest p-3 rounded-2xl rounded-tr-none shadow-sm text-white">
                <p className="text-sm">
                  I see the alert. I&apos;m reviewing her latest blood gas results
                  now. Has the nebulizer treatment started?
                </p>
              </div>
              <span className="text-xs text-fg-subtle mt-1 block text-right">
                09:17 AM
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-3 flex-shrink-0 flex items-center justify-center text-xs font-bold text-fg-muted">
              DH
            </div>
            <div className="max-w-[70%]">
              <div className="bg-surface p-3 rounded-2xl rounded-tl-none border border-line shadow-sm">
                <p className="text-sm text-fg">
                  Yes, started 10 mins ago. No significant improvement yet.
                  Considering IV steroids.
                </p>
              </div>
              <span className="text-xs text-fg-subtle mt-1 block">
                09:18 AM
              </span>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-surface border-t border-line">
          <div className="flex items-center gap-2">
            <button className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-2 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <Input type="text" placeholder="Type a message..." className="flex-1" />
            <button className="p-2 bg-forest text-white hover:bg-forest-2 rounded-lg transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>;
}