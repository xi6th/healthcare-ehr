'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, Shield, Settings, BarChart2, Activity, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react'
import { UserManagement } from '@/portals/admin/UserManagement'
import { PageHeader, Tabs } from '@/components/ui/parts'
import { Select } from '@/components/ui/Field'

const TONES: Record<string, string> = {
  blue: 'bg-mint text-forest-3',
  green: 'bg-mint text-forest-3',
  amber: 'bg-amber-soft text-amber',
  orange: 'bg-amber-soft text-amber',
  yellow: 'bg-amber-soft text-amber',
  red: 'bg-rose-soft text-rose',
  purple: 'bg-sky-soft text-sky',
  emerald: 'bg-mint text-forest-3',
}

export function AdminDashboard() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'roles' | 'settings'>('overview')

  const stats = [
    { label: 'Total Users', value: '248', change: '+12%', icon: Users, color: 'blue' },
    { label: 'Active Sessions', value: '43', change: '+8%', icon: Activity, color: 'green' },
    { label: 'System Health', value: '99.9%', change: 'Stable', icon: CheckCircle, color: 'emerald' },
    { label: 'Security Alerts', value: '2', change: '-50%', icon: AlertTriangle, color: 'amber' },
  ]

  const recentActivity = [
    { id: 1, action: 'New user registered', user: 'Dr. Michael Brown', time: '2 minutes ago', type: 'user' },
    { id: 2, action: 'Role permissions updated', user: 'Admin', time: '15 minutes ago', type: 'security' },
    { id: 3, action: 'System backup completed', user: 'System', time: '1 hour ago', type: 'system' },
    { id: 4, action: 'Failed login attempt', user: 'Unknown', time: '2 hours ago', type: 'security' },
  ]

  const systemModules = [
    { name: 'User Management', status: 'Active', users: 248, icon: Users },
    { name: 'Role & Permissions', status: 'Active', users: 12, icon: Shield },
    { name: 'System Settings', status: 'Active', users: 5, icon: Settings },
    { name: 'Analytics', status: 'Active', users: 156, icon: BarChart2 },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Portal"
        description={`Welcome back, ${user?.name}. You have full system control.`}
        actions={
          <div className="w-44">
            <Select aria-label="Period or unit" value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </Select>
          </div>
        }
      />

      <Tabs
        className="border-b border-line"
        value={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'users', label: 'User Management' },
          { id: 'roles', label: 'Roles & Permissions' },
          { id: 'settings', label: 'System Settings' },
        ]}
      />

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div key={idx} className="bg-surface rounded-xl border border-line p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${TONES[stat.color]} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-forest-3' : stat.change.startsWith('-') ? 'text-rose' : 'text-fg-muted'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-fg">{stat.value}</h3>
                  <p className="text-fg-muted text-sm mt-1">{stat.label}</p>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* System Modules */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-line p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-fg">System Modules</h2>
                <button className="text-sm text-forest-3 hover:text-forest-3 font-medium">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {systemModules.map((module, idx) => {
                  const Icon = module.icon
                  return (
                    <div key={idx} className="flex items-center gap-4 p-4 border border-line rounded-lg hover:border-forest/25 hover:bg-mint/50 transition-all cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-mint flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-forest-3" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-fg">{module.name}</p>
                        <p className="text-sm text-fg-muted">{module.users} users</p>
                      </div>
                      <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
                        {module.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-surface rounded-xl border border-line p-6">
              <h2 className="text-lg font-semibold text-fg mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'security' ? 'bg-rose-soft' :
                      activity.type === 'user' ? 'bg-mint' : 'bg-surface-2'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'security' ? 'bg-rose' :
                        activity.type === 'user' ? 'bg-forest' : 'bg-ink'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-fg">{activity.action}</p>
                      <p className="text-xs text-fg-muted">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-forest rounded-xl p-6 text-white">
            <h2 className="text-lg font-semibold mb-4">Admin Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button onClick={() => setActiveTab('users')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Users className="w-6 h-6 mb-2" />
                <p className="font-medium">Add User</p>
                <p className="text-xs text-white/80">Create new account</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Shield className="w-6 h-6 mb-2" />
                <p className="font-medium">Manage Roles</p>
                <p className="text-xs text-white/80">Update permissions</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Settings className="w-6 h-6 mb-2" />
                <p className="font-medium">System Config</p>
                <p className="text-xs text-white/80">Change settings</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <BarChart2 className="w-6 h-6 mb-2" />
                <p className="font-medium">View Reports</p>
                <p className="text-xs text-white/80">System analytics</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <UserManagement />
      )}

      {activeTab === 'roles' && (
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="text-center py-12">
            <Shield className="w-12 h-12 mx-auto text-fg-subtle mb-3" />
            <h2 className="text-lg font-semibold text-fg mb-2">Roles & Permissions</h2>
            <p className="text-fg-muted">Manage user roles and their associated permissions</p>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="text-center py-12">
            <Settings className="w-12 h-12 mx-auto text-fg-subtle mb-3" />
            <h2 className="text-lg font-semibold text-fg mb-2">System Settings</h2>
            <p className="text-fg-muted">Configure system-wide settings and preferences</p>
          </div>
        </div>
      )}
    </div>
  )
}
