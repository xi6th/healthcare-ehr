'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, ChevronRight, Moon, PanelLeftClose, PanelLeftOpen, Sun, ShieldAlert } from 'lucide-react'

import { Sidebar } from './Sidebar'
import { SearchBox } from './SearchBox'
import { Avatar } from './ui/Avatar'
import { Logo } from './ui/Logo'
import { useTheme } from './ui/theme'
import { revealThemeChange } from './ui/themeReveal'
import { useSidebar } from '@/contexts/SidebarContext'
import { useAuth } from '@/contexts/AuthContext'
import { isOn, locate, navFor } from '@/lib/nav'
import { canAccess } from '@/lib/access'
import { useEffect } from 'react'

interface AppLayoutProps {
  children: ReactNode
  title?: string
}

const iconButton =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-fg-subtle transition-colors duration-150 hover:bg-surface-2 hover:text-fg'

export function AppLayout({ children, title }: AppLayoutProps) {
  const pathname = usePathname()
  const { isCollapsed, toggleSidebar } = useSidebar()
  const { theme, toggle } = useTheme()
  const { user, ready } = useAuth()
  const router = useRouter()
  const allowed = canAccess(user?.role, pathname)

  useEffect(() => {
    if (ready && !user) router.replace('/login')
  }, [ready, user, router])
  const here = locate(pathname)
  const record = here && pathname !== here.page.path
  const { top, sections } = navFor(user?.role)
  const pages = [...top, ...sections.flatMap((s) => s.groups).flatMap((g) => g.pages)]

  return (
    <div className="flex min-h-screen bg-bg font-sans text-fg">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface px-5 sm:px-8 lg:px-10">
          <div className="lg:hidden">
            <Logo size={32} />
          </div>
          <button
            onClick={toggleSidebar}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-pressed={isCollapsed}
            className={`hidden lg:flex ${iconButton}`}
          >
            {isCollapsed ? <PanelLeftOpen size={19} strokeWidth={1.75} /> : <PanelLeftClose size={19} strokeWidth={1.75} />}
          </button>

          <nav aria-label="Breadcrumb" className="hidden min-w-0 flex-1 lg:block">
            <ol className="flex items-center gap-1.5 text-[14px]">
              {here ? (
                <>
                  <li className="text-fg-subtle">{here.group.label}</li>
                  <ChevronRight size={14} aria-hidden className="text-fg-subtle" />
                  <li className={record ? 'text-fg-muted' : 'font-semibold'}>
                    {record ? <Link href={here.page.path} className="hover:text-fg">{here.page.label}</Link> : here.page.label}
                  </li>
                  {record && (
                    <>
                      <ChevronRight size={14} aria-hidden className="text-fg-subtle" />
                      <li aria-current="page" className="truncate font-semibold">{pathname.endsWith('/new') ? 'New' : title ?? 'Record'}</li>
                    </>
                  )}
                </>
              ) : (
                <li className="font-semibold">{title ?? 'Dashboard'}</li>
              )}
            </ol>
          </nav>

          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-0.5 sm:flex-none">
            <SearchBox />
            <span aria-hidden className="mx-1.5 hidden h-6 w-px bg-line sm:block" />
            <button
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={(e) => revealThemeChange(e, toggle)}
              className={iconButton}
            >
              {theme === 'dark' ? <Sun size={19} strokeWidth={1.75} /> : <Moon size={19} strokeWidth={1.75} />}
            </button>
            <button aria-label="Notifications" className={`relative ${iconButton}`}>
              <Bell size={19} strokeWidth={1.75} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-lime ring-2 ring-surface" />
            </button>
            {user && (
              <Link href="/settings" aria-label="Profile and settings" className="ml-2">
                <Avatar name={user.name} size={34} />
              </Link>
            )}
          </div>
        </header>

        <nav aria-label="Primary" className="flex gap-1 overflow-x-auto border-b border-line bg-surface px-5 py-2 sm:px-8 lg:hidden">
          {pages.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              aria-current={isOn(pathname, p.path) ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
                isOn(pathname, p.path) ? 'bg-forest text-white' : 'text-fg-muted'
              }`}
            >
              {p.label}
            </Link>
          ))}
        </nav>

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">
          {/* A page the role cannot open is never rendered, so none of its records reach the screen. */}
          <div className="w-full">{!ready || !user ? null : allowed ? children : <NoAccess />}</div>
        </main>
      </div>
    </div>
  )
}

function NoAccess() {
  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-line bg-surface p-8 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose-soft text-rose"><ShieldAlert size={22} /></span>
      <h1 className="mt-4 text-[20px] font-semibold">You do not have access to this page</h1>
      <p className="mt-2 text-[13.5px] text-fg-muted">Your account’s role does not include it. Ask an administrator if you need it.</p>
      <Link href="/" className="mt-5 inline-flex h-10 items-center rounded-lg bg-forest px-4 text-[13.5px] font-semibold text-white">Go to your dashboard</Link>
    </div>
  )
}
