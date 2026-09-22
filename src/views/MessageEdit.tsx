import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Send, Paperclip, ChevronLeft, User, Plus, Trash2 } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Message } from '@/data/mock';
import { currentUser } from '@/data/mock';

const DEFAULT_MESSAGE: Message = {
  id: '',
  sender: currentUser.name,
  senderRole: currentUser.role,
  content: '',
  timestamp: new Date().toISOString(),
  read: false,
  priority: 'Normal'
};

export function MessageEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { messages, addMessage, updateMessage } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingMessage = messages.find(m => m.id === id);

  const [formData, setFormData] = useState<Message>(
    isCreateMode ? DEFAULT_MESSAGE : (existingMessage || messages[0])
  );

  const [replyText, setReplyText] = useState('');
  const [thread, setThread] = useState<Message[]>(existingMessage ? [existingMessage] : []);

  const handleSend = () => {
    if (!replyText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: currentUser.name,
      senderRole: currentUser.role,
      content: replyText,
      timestamp: new Date().toISOString(),
      read: false,
      priority: 'Normal',
      threadId: isCreateMode ? undefined : formData.threadId || formData.id
    };

    if (isCreateMode) {
      addMessage(newMessage);
    } else {
      updateMessage(newMessage);
      setThread([...thread, newMessage]);
    }

    setReplyText('');
  };

  const handleSave = () => {
    if (isCreateMode && formData.content.trim()) {
      const newMessage: Message = {
        ...formData,
        id: Date.now().toString()
      };
      addMessage(newMessage);
    }
    router.push('/messages');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/messages')}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h2 className="font-bold text-slate-900">
              {isCreateMode ? 'New Message' : formData.sender}
            </h2>
            <p className="text-xs text-slate-500">
              {isCreateMode ? 'Compose a new message' : formData.senderRole}
            </p>
          </div>
        </div>
        {!isCreateMode && (
          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Thread
          </button>
        )}
      </div>

      {/* Message Thread */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {isCreateMode ? (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-center">Compose your message below</p>
          </div>
        ) : (
          thread.map((msg, idx) => (
            <div
              key={msg.id || idx}
              className={`flex gap-4 ${msg.sender === currentUser.name ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                msg.sender === currentUser.name
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-slate-200 text-slate-600'
              }`}>
                {msg.sender.charAt(0)}
              </div>
              <div className="flex-1">
                <div className={`p-4 rounded-2xl shadow-sm ${
                  msg.sender === currentUser.name
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-white border border-slate-200 rounded-tl-none'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                </div>
                <span className={`text-xs text-slate-400 mt-1 block ${msg.sender === currentUser.name ? 'text-right' : ''}`}>
                  {new Date(msg.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200">
        {isCreateMode ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Recipient
              </label>
              <input
                type="text"
                placeholder="Search for recipient..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Message
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Type your message..."
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={!formData.content.trim()}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
              >
                Send Message
              </button>
              <button
                onClick={() => router.push('/messages')}
                className="px-4 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Type a reply..."
              className="flex-1 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 rounded-lg px-4 py-2 text-sm transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!replyText.trim()}
              className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
