import React, { useState, useEffect, useRef } from 'react';
import { Video, Calendar, Phone, Mic, MicOff, Monitor, MonitorOff, MessageSquare, X, ChevronUp, ChevronDown, Settings, Volume2, Disc, VideoOff, Users, Copy, FileText } from 'lucide-react';

interface CallState {
  isConnected: boolean;
  isMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
  isRecording: boolean;
  duration: number;
  showChat: boolean;
  showParticipants: boolean;
  callQuality: 'high' | 'medium' | 'low';
}

export function Telemedicine() {
  const [callState, setCallState] = useState<CallState>({
    isConnected: false,
    isMuted: false,
    isVideoOff: false,
    isScreenSharing: false,
    isRecording: false,
    duration: 0,
    showChat: false,
    showParticipants: false,
    callQuality: 'high'
  });

  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Sarah Jenkins', message: 'Hello Doctor, can you hear me clearly?', time: '2:00 PM', isMe: false },
    { id: 2, sender: 'Dr. Reynolds', message: 'Yes, Sarah! I can hear and see you perfectly. How are you feeling?', time: '2:01 PM', isMe: true },
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [participants] = useState([
    { id: 1, name: 'Dr. Sarah Reynolds (You)', role: 'Physician', isSpeaking: false },
    { id: 2, name: 'Sarah Jenkins', role: 'Patient', isSpeaking: true },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callState.isConnected) {
      interval = setInterval(() => {
        setCallState(prev => ({ ...prev, duration: prev.duration + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState.isConnected]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleCall = () => {
    setCallState(prev => ({ ...prev, isConnected: !prev.isConnected }));
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'Dr. Reynolds',
        message: newMessage,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        isMe: true
      }]);
      setNewMessage('');
    }
  };

  const copyMeetingLink = () => {
    navigator.clipboard.writeText('https://medipulse.ai/meeting/abc-123');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Telemedicine</h1>
          <p className="text-slate-500 text-sm">
            Virtual visits and remote consultations
          </p>
        </div>
        <button
          onClick={toggleCall}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            callState.isConnected
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <Video className="w-4 h-4" />
          {callState.isConnected ? 'End Call' : 'Start Instant Visit'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Main Video Area */}
          <div className="bg-slate-900 rounded-xl overflow-hidden relative shadow-lg">
            {!callState.isConnected ? (
              // Waiting / Pre-call Screen
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Video className="w-12 h-12 text-slate-400" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    Ready to Start Consultation
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
                    Click &quot;Start Instant Visit&quot; to begin the video call. The patient will be notified to join.
                  </p>
                  <div className="flex items-center justify-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Today, 2:00 PM</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>Sarah Jenkins</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Active Call Screen
              <div className="aspect-video relative bg-gradient-to-br from-slate-800 to-slate-900">
                {/* Patient Video */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                      <Users className="w-16 h-16 text-white" />
                      {/* Speaking indicator */}
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Volume2 className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h3 className="text-white text-2xl font-semibold">Sarah Jenkins</h3>
                    <p className="text-slate-300">Patient</p>
                  </div>
                </div>

                {/* Self View (PiP) */}
                <div className="absolute top-4 right-4 w-48 h-36 bg-slate-800 rounded-lg overflow-hidden border-2 border-slate-600 shadow-xl">
                  <div className="w-full h-full flex items-center justify-center relative">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    {callState.isMuted && (
                      <div className="absolute bottom-2 left-2 bg-red-600 rounded-full p-1">
                        <MicOff className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Call Timer */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <div className="flex items-center gap-2 text-white text-sm font-mono">
                    {callState.isRecording && <Disc className="w-4 h-4 text-red-500 animate-pulse" />}
                    <span>{formatTime(callState.duration)}</span>
                  </div>
                </div>

                {/* Call Quality Indicator */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      callState.callQuality === 'high' ? 'bg-green-500' :
                      callState.callQuality === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="text-white text-xs font-medium capitalize">
                      {callState.callQuality} Quality
                    </span>
                  </div>
                </div>

                {/* Recording Badge */}
                {callState.isRecording && (
                  <div className="absolute top-16 right-4 bg-red-600 text-white px-3 py-1 rounded-lg flex items-center gap-2 text-sm font-medium">
                    <Disc className="w-4 h-4 animate-pulse" />
                    REC
                  </div>
                )}

                {/* Screen Share Indicator */}
                {callState.isScreenSharing && (
                  <div className="absolute bottom-24 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium">
                    <Monitor className="w-4 h-4" />
                    You are sharing your screen
                  </div>
                )}
              </div>
            )}

            {/* Video Controls */}
            {callState.isConnected && (
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <div className="flex justify-center items-center gap-3">
                  {/* Mic Toggle */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, isMuted: !prev.isMuted }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.isMuted
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title={callState.isMuted ? 'Unmute' : 'Mute'}
                  >
                    {callState.isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  {/* Video Toggle */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, isVideoOff: !prev.isVideoOff }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.isVideoOff
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title={callState.isVideoOff ? 'Turn on camera' : 'Turn off camera'}
                  >
                    {callState.isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  </button>

                  {/* Screen Share */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, isScreenSharing: !prev.isScreenSharing }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.isScreenSharing
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title={callState.isScreenSharing ? 'Stop sharing' : 'Share screen'}
                  >
                    {callState.isScreenSharing ? <MonitorOff className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                  </button>

                  {/* Recording */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, isRecording: !prev.isRecording }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.isRecording
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title={callState.isRecording ? 'Stop recording' : 'Start recording'}
                  >
                    <Disc className="w-5 h-5" />
                  </button>

                  {/* End Call */}
                  <button
                    onClick={toggleCall}
                    className="p-4 bg-red-600 hover:bg-red-700 rounded-full text-white transition-all"
                    title="End call"
                  >
                    <Phone className="w-5 h-5" />
                  </button>

                  {/* Chat */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, showChat: !prev.showChat }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.showChat
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title="Chat"
                  >
                    <MessageSquare className="w-5 h-5" />
                  </button>

                  {/* Participants */}
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, showParticipants: !prev.showParticipants }))}
                    className={`p-4 rounded-full transition-all ${
                      callState.showParticipants
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700/80 hover:bg-slate-600/80 text-white'
                    }`}
                    title="Participants"
                  >
                    <Users className="w-5 h-5" />
                  </button>

                  {/* Settings */}
                  <button
                    className="p-4 bg-slate-700/80 hover:bg-slate-600/80 rounded-full text-white transition-all"
                    title="Settings"
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Side Panels */}
          <div className="flex gap-4">
            {/* Chat Panel */}
            {callState.showChat && (
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-96">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                  <h3 className="font-semibold text-slate-900">Chat</h3>
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, showChat: false }))}
                    className="p-1 hover:bg-slate-200 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs ${msg.isMe ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-900'} rounded-lg px-3 py-2`}>
                        {!msg.isMe && <p className="text-xs font-medium text-blue-600 mb-1">{msg.sender}</p>}
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${msg.isMe ? 'text-blue-200' : 'text-slate-500'}`}>{msg.time}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <div className="p-4 border-t border-slate-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Participants Panel */}
            {callState.showParticipants && (
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                  <h3 className="font-semibold text-slate-900">Participants ({participants.length})</h3>
                  <button
                    onClick={() => setCallState(prev => ({ ...prev, showParticipants: false }))}
                    className="p-1 hover:bg-slate-200 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
                <div className="p-4 space-y-3">
                  {participants.map(p => (
                    <div key={p.id} className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        {p.isSpeaking && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Upcoming Visits */}
        <div className="space-y-6">
          {/* Meeting Link */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Meeting Details</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500 font-medium">Meeting Link</label>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    value="https://medipulse.ai/meeting/abc-123"
                    readOnly
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                  />
                  <button
                    onClick={copyMeetingLink}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Copy link"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500 font-medium">Meeting ID</label>
                <p className="text-sm font-mono text-slate-900 mt-1">ABC-123-XYZ</p>
              </div>
            </div>
          </div>

          {/* Upcoming Visits */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Upcoming Visits</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-blue-900 text-sm">2:00 PM</span>
                  <span className="bg-blue-200 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                    NOW
                  </span>
                </div>
                <p className="font-medium text-slate-900">Sarah Jenkins</p>
                <p className="text-xs text-slate-500">Post-op Follow-up</p>
                {!callState.isConnected ? (
                  <button
                    onClick={toggleCall}
                    className="w-full mt-3 bg-blue-600 text-white text-xs py-2 rounded font-medium hover:bg-blue-700 transition-colors"
                  >
                    Join Room
                  </button>
                ) : (
                  <div className="flex items-center gap-2 mt-3 text-green-600 text-xs font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    In Call
                  </div>
                )}
              </div>

              <div className="p-4 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-700 text-sm">3:30 PM</span>
                </div>
                <p className="font-medium text-slate-900">Robert Chen</p>
                <p className="text-xs text-slate-500">Medication Review</p>
              </div>

              <div className="p-4 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-700 text-sm">4:15 PM</span>
                </div>
                <p className="font-medium text-slate-900">Emily Davis</p>
                <p className="text-xs text-slate-500">Initial Consultation</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm font-medium text-slate-700 transition-colors flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Schedule Appointment
              </button>
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm font-medium text-slate-700 transition-colors flex items-center gap-2">
                <FileText className="w-4 h-4" />
                View Clinical Notes
              </button>
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm font-medium text-slate-700 transition-colors flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
