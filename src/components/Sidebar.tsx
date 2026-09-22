'use client'

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Users, Activity, Calendar, TestTube, ClipboardList, Stethoscope, BarChart2, MessageSquare, Settings, ShieldAlert, Heart, Pill, FileText, Video, DollarSign, CheckSquare, LogOut, Briefcase, Shield, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';
import { useAuth } from '@/contexts/AuthContext';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isCollapsed, toggleSidebar } = useSidebar();
  const { user, logout } = useAuth();

  const navSections = [{
    title: 'Admin',
    items: [{
      icon: Users,
      label: 'User Management',
      path: '/admin/users'
    }]
  }, {
    title: 'Clinical',
    items: [{
      icon: LayoutDashboard,
      label: 'Dashboard',
      path: '/'
    }, {
      icon: Users,
      label: 'Patients',
      path: '/patients'
    }, {
      icon: Activity,
      label: 'Live Vitals',
      path: '/vitals'
    }]
  }, {
    title: 'Scheduling',
    items: [{
      icon: Calendar,
      label: 'Appointments',
      path: '/appointments'
    }, {
      icon: Video,
      label: 'Telemedicine',
      path: '/telemedicine'
    }]
  }, {
    title: 'Clinical Support',
    items: [{
      icon: Pill,
      label: 'E-Prescribing',
      path: '/e-prescribing'
    }, {
      icon: FileText,
      label: 'Clinical Notes',
      path: '/clinical-notes'
    }, {
      icon: ClipboardList,
      label: 'Orders',
      path: '/orders'
    }, {
      icon: TestTube,
      label: 'Lab Results',
      path: '/labs'
    }, {
      icon: Stethoscope,
      label: 'Consultants',
      path: '/consultants'
    }]
  }, {
    title: 'HR & Admin',
    items: [{
      icon: Briefcase,
      label: 'Staff Management',
      path: '/staff'
    }, {
      icon: Shield,
      label: 'Role & Permissions',
      path: '/roles'
    }, {
      icon: BarChart2,
      label: 'Analytics',
      path: '/analytics'
    }, {
      icon: DollarSign,
      label: 'Billing',
      path: '/billing'
    }, {
      icon: MessageSquare,
      label: 'Messages',
      path: '/messages',
      badge: 3
    }]
  }, {
    title: 'Compliance',
    items: [{
      icon: CheckSquare,
      label: 'Quality Measures',
      path: '/quality-measures'
    }, {
      icon: ShieldAlert,
      label: 'Audit Logs',
      path: '/audit-logs'
    }, {
      icon: Settings,
      label: 'Settings',
      path: '/settings'
    }]
  }];

  return (
    <aside
      className={`hidden md:flex flex-col bg-white border-r border-slate-200 h-screen fixed left-0 top-0 z-50 overflow-y-auto transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo Area */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center w-full' : ''}`}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold text-slate-900 tracking-tight whitespace-nowrap overflow-hidden">
              MediPulse<span className="text-blue-600">.ai</span>
            </span>
          )}
        </div>
        <button
          onClick={toggleSidebar}
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
        {navSections.map((section, idx) => (
          <div key={idx}>
            {!isCollapsed && (
              <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map(item => {
                const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group relative ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <item.icon className={`w-5 h-5 transition-colors flex-shrink-0 ${isActive ? 'text-blue-600' : ''}`} />
                    {!isCollapsed && (
                      <span className="text-sm whitespace-nowrap">{item.label}</span>
                    )}
                    {!isCollapsed && item.badge && (
                      <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/50">
        {!isCollapsed ? (
          <div className="flex items-center gap-3">
            <img src={user?.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-500 truncate capitalize">
                {user?.role}
              </p>
            </div>
            <button
              onClick={() => {
                logout()
                router.push('/login')
              }}
              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <img src={user?.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            <button
              onClick={() => {
                logout()
                router.push('/login')
              }}
              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
