import type { UserRole } from '@/contexts/AuthContext'
import { canAccess } from './access'
import {
  Activity, BarChart2, Briefcase, Calendar, Droplet, CheckSquare, ClipboardList, DollarSign, FileText, HeartPulse,
  LayoutDashboard, MessageSquare, PieChart, Pill, Settings, Shield, ShieldAlert, Stethoscope, Target, TestTube, UserCog,
  Users, Video, type LucideIcon,
} from 'lucide-react'

export type NavPage = { path: string; label: string; icon: LucideIcon; badge?: number }
export type NavGroup = { id: string; label: string; icon: LucideIcon; pages: NavPage[] }

/** The one list of pages: the sidebar, breadcrumbs, mobile nav and search palette all read it. */
export const DASHBOARD: NavPage = { path: '/', label: 'Dashboard', icon: LayoutDashboard }

export const INSIGHTS: NavPage = { path: '/insights', label: 'Insights', icon: PieChart }

/** The patient portal's own pages, listed flat under the dashboard. */
export const MY_PAGES: NavPage[] = [
  { path: '/my/visits', label: 'My visits', icon: Calendar },
  { path: '/my/medicines', label: 'My medicines', icon: Pill },
  { path: '/my/results', label: 'My results', icon: TestTube },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export const NAV: { label: string; groups: NavGroup[] }[] = [
  {
    label: 'Care',
    groups: [
      {
        id: 'clinical', label: 'Clinical', icon: HeartPulse,
        pages: [
          { path: '/patients', label: 'Patients', icon: Users },
          { path: '/vitals', label: 'Live Vitals', icon: Activity },
          { path: '/clinical-notes', label: 'Clinical Notes', icon: FileText },
          { path: '/treatment-plans', label: 'Treatment Plans', icon: Target },
        ],
      },
      {
        id: 'scheduling', label: 'Scheduling', icon: Calendar,
        pages: [
          { path: '/appointments', label: 'Appointments', icon: Calendar },
          { path: '/telemedicine', label: 'Telemedicine', icon: Video },
          { path: '/messages', label: 'Messages', icon: MessageSquare, badge: 3 },
        ],
      },
      {
        id: 'support', label: 'Clinical Support', icon: Stethoscope,
        pages: [
          { path: '/e-prescribing', label: 'E-Prescribing', icon: Pill },
          { path: '/orders', label: 'Orders', icon: ClipboardList },
          { path: '/labs', label: 'Lab Results', icon: TestTube },
          { path: '/blood-donors', label: 'Blood Donors', icon: Droplet },
          { path: '/consultants', label: 'Consultants', icon: Stethoscope },
        ],
      },
    ],
  },
  {
    label: 'Admin',
    groups: [
      {
        id: 'people', label: 'People', icon: Briefcase,
        pages: [
          { path: '/staff', label: 'Staff', icon: Briefcase },
          { path: '/roles', label: 'Roles & Permissions', icon: Shield },
          { path: '/admin/users', label: 'User Accounts', icon: UserCog },
        ],
      },
      {
        id: 'business', label: 'Business', icon: BarChart2,
        pages: [
          { path: '/analytics', label: 'Analytics', icon: BarChart2 },
          { path: '/billing', label: 'Billing', icon: DollarSign },
        ],
      },
      {
        id: 'compliance', label: 'Compliance', icon: ShieldAlert,
        pages: [
          { path: '/quality-measures', label: 'Quality Measures', icon: CheckSquare },
          { path: '/audit-logs', label: 'Audit Logs', icon: ShieldAlert },
          { path: '/settings', label: 'Settings', icon: Settings },
        ],
      },
    ],
  },
]

/** What one role's sidebar holds: the pages at the top, then only the sections it can open. */
export function navFor(role: UserRole | undefined) {
  const patient = role === 'patient'
  const top = [DASHBOARD, patient ? { ...INSIGHTS, label: 'My health' } : INSIGHTS, ...(patient ? MY_PAGES : [])]
  const sections = patient ? [] : NAV.map((section) => ({
    ...section,
    groups: section.groups.map((g) => ({ ...g, pages: g.pages.filter((p) => canAccess(role, p.path)) })).filter((g) => g.pages.length),
  })).filter((section) => section.groups.length)
  return { top: role ? top : [], sections: role ? sections : [] }
}

export const isOn = (pathname: string, path: string) =>
  path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(path + '/')

/** Where you are: the section, the page, and whether a record is open. */
export function locate(pathname: string) {
  for (const section of NAV)
    for (const group of section.groups)
      for (const page of group.pages) if (isOn(pathname, page.path)) return { group, page }
  return null
}
