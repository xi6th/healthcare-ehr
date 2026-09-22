import React from 'react';
import { User, Shield, Bell, Lock, Globe, Database } from 'lucide-react';
import { currentUser } from '@/data/mock';
export function Settings() {
  return <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm">
          Manage your account and system preferences
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <div className="space-y-1">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium text-sm flex items-center gap-3">
            <User className="w-4 h-4" /> Profile
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm flex items-center gap-3 transition-colors">
            <Shield className="w-4 h-4" /> Security & Access
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm flex items-center gap-3 transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm flex items-center gap-3 transition-colors">
            <Database className="w-4 h-4" /> Data & Privacy
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              Profile Information
            </h2>

            <div className="flex items-center gap-6 mb-8">
              <img src={currentUser.avatar} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-slate-50" />
              <div>
                <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                  Change Photo
                </button>
                <p className="text-xs text-slate-400 mt-2">
                  JPG, GIF or PNG. Max size of 800K
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input type="text" defaultValue={currentUser.name} className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Role
                </label>
                <input type="text" defaultValue={currentUser.role} disabled className="w-full rounded-lg border-slate-200 bg-slate-50 text-slate-500 text-sm cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Department
                </label>
                <input type="text" defaultValue={currentUser.department} disabled className="w-full rounded-lg border-slate-200 bg-slate-50 text-slate-500 text-sm cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input type="email" defaultValue="s.reynolds@medipulse.ai" className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Save Changes
              </button>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              System Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900 text-sm">
                    Two-Factor Authentication
                  </p>
                  <p className="text-xs text-slate-500">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <button className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                  Enabled
                </button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <p className="font-medium text-slate-900 text-sm">
                    Session Timeout
                  </p>
                  <p className="text-xs text-slate-500">
                    Auto-logout after inactivity
                  </p>
                </div>
                <select className="text-sm border-slate-200 rounded-lg text-slate-600">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}