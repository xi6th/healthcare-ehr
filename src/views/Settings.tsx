'use client'

import React from 'react';
import { User, Shield, Bell, Lock, Globe, Database } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { PageHeader, Card, Tabs } from '@/components/ui/parts';

export function Settings() {
  const { user } = useAuth();
  if (!user) return null;

  return <div className="w-full space-y-8">
      <PageHeader
        title="Settings"
        description="Manage your account and system preferences"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <div className="space-y-1">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-mint text-forest-3 font-medium text-sm flex items-center gap-3">
            <User className="w-4 h-4" /> Profile
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-fg-muted hover:bg-surface-2 font-medium text-sm flex items-center gap-3 transition-colors">
            <Shield className="w-4 h-4" /> Security & Access
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-fg-muted hover:bg-surface-2 font-medium text-sm flex items-center gap-3 transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-fg-muted hover:bg-surface-2 font-medium text-sm flex items-center gap-3 transition-colors">
            <Database className="w-4 h-4" /> Data & Privacy
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold text-fg mb-6">
              Profile Information
            </h2>

            <div className="flex items-center gap-6 mb-8">
              <img src={user.avatar} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-line" />
              <div>
                <Button variant="secondary">Change Photo</Button>
                <p className="text-xs text-fg-subtle mt-2">
                  JPG, GIF or PNG. Max size of 800K
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Full Name</label>
                <Input type="text" defaultValue={user.name} />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Role</label>
                <Input type="text" defaultValue={user.role} disabled />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Organisation</label>
                <Input type="text" defaultValue={user.organization ?? 'Not set'} disabled />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Department</label>
                <Input type="text" defaultValue={user.department ?? 'Not set'} disabled />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold">Email</label>
                <Input type="email" defaultValue={user.email} />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-line flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </div>

          {/* Preferences */}
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold text-fg mb-6">
              System Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-fg text-sm">
                    Two-Factor Authentication
                  </p>
                  <p className="text-xs text-fg-muted">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <button className="bg-mint text-forest-3 px-3 py-1 rounded-full text-xs font-bold">
                  Enabled
                </button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-line">
                <div>
                  <p className="font-medium text-fg text-sm">
                    Session Timeout
                  </p>
                  <p className="text-xs text-fg-muted">
                    Auto-logout after inactivity
                  </p>
                </div>
                <div className="w-44"><Select aria-label="Session Timeout">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                </Select></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}