import React, { useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Send, Paperclip, ArrowLeft } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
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

  const sent = useRef(false);

  const handleSave = () => {
    if (sent.current) return;
    sent.current = true;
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
    <div className="flex h-[calc(100vh-8rem)] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line p-4">
        <div className="flex min-w-0 items-center gap-3">
          <Button variant="secondary" size="sm" onClick={() => router.push('/messages')} aria-label="Back to Messages" icon={<ArrowLeft size={14} />} />
          {!isCreateMode && <Avatar name={formData.sender} size={40} />}
          <div className="min-w-0">
            <h1 className="truncate text-[18px] font-semibold tracking-[-0.02em]">
              {isCreateMode ? 'New Message' : formData.sender}
            </h1>
            <p className="text-[12.5px] text-fg-muted">
              {isCreateMode ? 'Compose a new message' : formData.senderRole}
            </p>
          </div>
        </div>
        {!isCreateMode && <Button size="sm" onClick={handleSave}>Save Thread</Button>}
      </div>

      {/* Message Thread */}
      <div className="flex-1 space-y-6 overflow-y-auto bg-surface-2/50 p-6">
        {isCreateMode ? (
          <p className="py-6 text-center text-[13.5px] text-fg-muted">Compose your message below</p>
        ) : (
          thread.map((msg, idx) => {
            const mine = msg.sender === currentUser.name;
            return (
              <div key={msg.id || idx} className={`flex gap-3 ${mine ? 'flex-row-reverse' : ''}`}>
                <Avatar name={msg.sender} size={36} />
                <div className="min-w-0 flex-1">
                  <div className={`rounded-2xl p-4 ${mine ? 'rounded-tr-none bg-forest text-white' : 'rounded-tl-none border border-line bg-surface'}`}>
                    <p className="text-[14px]">{msg.content}</p>
                  </div>
                  <span className={`mt-1 block text-[12px] text-fg-subtle ${mine ? 'text-right' : ''}`}>
                    {new Date(msg.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-line p-4">
        {isCreateMode ? (
          <div className="space-y-4">
            <Field label="Recipient">
              <Input type="text" placeholder="Search for recipient..." aria-label="Recipient" />
            </Field>
            <Field label="Message">
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={4}
                placeholder="Type your message..."
                aria-label="Message"
              />
            </Field>
            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={!formData.content.trim()}>Send Message</Button>
              <Button variant="secondary" onClick={() => router.push('/messages')}>Cancel</Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" aria-label="Attach file" icon={<Paperclip size={17} />} />
            <Input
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
              aria-label="Reply"
            />
            <Button onClick={handleSend} disabled={!replyText.trim()} aria-label="Send" icon={<Send size={15} />} />
          </div>
        )}
      </div>
    </div>
  );
}
