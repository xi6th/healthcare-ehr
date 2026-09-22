'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, Shield, Settings, BarChart2, Activity, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react'
import { UserManagement } from '@/portals/admin/UserManagement'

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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Portal</h1>
          <p className="text-slate-500">Welcome back, {user?.name}. You have full system control.</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-slate-200 rounded-lg p-1 flex gap-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'users'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'roles'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Roles & Permissions
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'settings'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          System Settings
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                    </div>
                    <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : stat.change.startsWith('-') ? 'text-red-600' : 'text-slate-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                  <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* System Modules */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900">System Modules</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {systemModules.map((module, idx) => {
                  const Icon = module.icon
                  return (
                    <div key={idx} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900">{module.name}</p>
                        <p className="text-sm text-slate-500">{module.users} users</p>
                      </div>
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        {module.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'security' ? 'bg-red-50' :
                      activity.type === 'user' ? 'bg-blue-50' : 'bg-slate-50'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'security' ? 'bg-red-500' :
                        activity.type === 'user' ? 'bg-blue-500' : 'bg-slate-500'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900">{activity.action}</p>
                      <p className="text-xs text-slate-500">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
            <h2 className="text-lg font-semibold mb-4">Admin Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button onClick={() => setActiveTab('users')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Users className="w-6 h-6 mb-2" />
                <p className="font-medium">Add User</p>
                <p className="text-xs text-blue-100">Create new account</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Shield className="w-6 h-6 mb-2" />
                <p className="font-medium">Manage Roles</p>
                <p className="text-xs text-blue-100">Update permissions</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <Settings className="w-6 h-6 mb-2" />
                <p className="font-medium">System Config</p>
                <p className="text-xs text-blue-100">Change settings</p>
              </button>
              <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
                <BarChart2 className="w-6 h-6 mb-2" />
                <p className="font-medium">View Reports</p>
                <p className="text-xs text-blue-100">System analytics</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <UserManagement />
      )}

      {activeTab === 'roles' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-center py-12">
            <Shield className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Roles & Permissions</h2>
            <p className="text-slate-500">Manage user roles and their associated permissions</p>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-center py-12">
            <Settings className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h2 className="text-lg font-semibold text-slate-900 mb-2">System Settings</h2>
            <p className="text-slate-500">Configure system-wide settings and preferences</p>
          </div>
        </div>
      )}
    </div>
  )
}
