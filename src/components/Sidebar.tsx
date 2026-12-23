'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, LogOut } from 'lucide-react'

import { useSidebar } from '@/contexts/SidebarContext'
import { useAuth } from '@/contexts/AuthContext'
import { portalName } from '@/lib/access'
import { isOn, navFor, type NavGroup } from '@/lib/nav'
import { Avatar } from './ui/Avatar'
import { Logo } from './ui/Logo'

const EASE = [0.23, 1, 0.32, 1] as const
// Every page draws its own shell, so what the user opened is remembered here.
const openGroups: Record<string, boolean> = {}

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { isCollapsed } = useSidebar()
  const { user, logout } = useAuth()
  const { top, sections } = navFor(user?.role)

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col overflow-hidden border-r border-line bg-surface transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] lg:flex ${
        isCollapsed ? 'w-20' : 'w-[232px]'
      }`}
    >
      <div className={`flex h-16 shrink-0 items-center gap-3 border-b border-line ${isCollapsed ? 'justify-center' : 'px-5'}`}>
        <Logo size={36} />
        {!isCollapsed && (
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-bold">MediPulse.ai</span>
            <span className="block text-[12.5px] text-fg-subtle">{user ? portalName(user.role) : 'Health records'}</span>
          </span>
        )}
      </div>

      <nav aria-label="Primary" className={`mt-5 flex-1 overflow-y-auto overflow-x-hidden text-[14.5px] ${isCollapsed ? 'px-2' : 'px-3'}`}>
        <div className="mb-4 space-y-0.5">
          {top.map(({ path, label, icon: Icon }) => {
            const on = isOn(pathname, path)
            return (
              <Link
                key={path}
                href={path}
                title={isCollapsed ? label : undefined}
                aria-current={on ? 'page' : undefined}
                className={`relative flex items-center gap-3 rounded-lg py-2.5 transition-colors duration-150 ${isCollapsed ? 'justify-center' : 'px-3'} ${
                  on ? 'font-semibold text-fg' : 'font-medium text-fg-muted hover:text-fg'
                }`}
              >
                {on && <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-forest-3" />}
                <Icon size={19} strokeWidth={on ? 2.1 : 1.75} className={on ? 'text-forest-3' : ''} />
                {!isCollapsed && label}
              </Link>
            )
          })}
        </div>

        {sections.map((section) => (
          <div key={section.label} className="mb-5">
            {isCollapsed ? (
              <div className="mx-auto mb-2 h-px w-6 bg-line" />
            ) : (
              <div className="mb-2 px-3 text-[12px] font-semibold text-fg-subtle">{section.label}</div>
            )}
            <div className="space-y-0.5">
              {section.groups.map((g) => (
                <Group key={g.id} group={g} collapsed={isCollapsed} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {user && (
        <div className={`border-t border-line ${isCollapsed ? 'flex flex-col items-center gap-2 p-2' : 'flex items-center gap-3 p-4'}`}>
          <Avatar name={user.name} />
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold">{user.name}</div>
              <div className="text-[12.5px] capitalize text-fg-subtle">{user.role}</div>
            </div>
          )}
          <button
            onClick={() => {
              logout()
              router.push('/login')
            }}
            aria-label="Sign out"
            title="Sign out"
            className="rounded-lg p-2 text-fg-subtle transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <LogOut size={16} />
          </button>
        </div>
      )}
    </aside>
  )
}

/** A collapsible section; opens by itself when you are on one of its pages. */
function Group({ group, collapsed, pathname }: { group: NavGroup; collapsed: boolean; pathname: string }) {
  const inside = group.pages.some((p) => isOn(pathname, p.path))
  const [open, setOpen] = useState(openGroups[group.id] ?? inside)
  const Icon = group.icon
  if (collapsed) {
    return (
      <Link
        href={group.pages[0].path}
        title={group.label}
        aria-label={group.label}
        className={`relative flex justify-center rounded-lg py-2.5 ${inside ? 'text-forest-3' : 'text-fg-muted hover:text-fg'}`}
      >
        {inside && <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-forest-3" />}
        <Icon size={19} strokeWidth={1.75} />
      </Link>
    )
  }
  return (
    <div>
      <button
        onClick={() => {
          openGroups[group.id] = !open
          setOpen(!open)
        }}
        aria-expanded={open}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-medium transition-colors duration-150 ${inside ? 'text-fg' : 'text-fg-muted hover:text-fg'}`}
      >
        <Icon size={19} strokeWidth={1.9} />
        <span className="flex-1 truncate">{group.label}</span>
        <ChevronDown size={16} className={`text-fg-subtle transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="ml-[21px] border-l border-line py-1 pl-3">
              {group.pages.map((p) => {
                const on = isOn(pathname, p.path)
                return (
                  <Link
                    key={p.path}
                    href={p.path}
                    aria-current={on ? 'page' : undefined}
                    className={`relative flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[14px] transition-colors duration-150 ${on ? 'font-semibold text-fg' : 'text-fg-muted hover:text-fg'}`}
                  >
                    {on && <span aria-hidden className="absolute -left-[13px] inset-y-2 w-[2px] rounded-full bg-forest-3" />}
                    <span className="truncate">{p.label}</span>
                    {p.badge && <span className="rounded-full bg-lime px-1.5 text-[11.5px] font-semibold text-ink">{p.badge}</span>}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
