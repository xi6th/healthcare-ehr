'use client'

import React, { createContext, useContext, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'medipulse.theme'
const listeners = new Set<() => void>()

/**
 * Runs before first paint (see the root layout) so the right theme is on <html> before React hydrates.
 * An explicit choice from the toggle wins; otherwise the operating system's preference decides.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem('${STORAGE_KEY}');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.add('dark')}`

function subscribe(cb: () => void) {
  listeners.add(cb)
  // Follow the system while the user has not picked a theme themselves.
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const onSystem = () => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return
    } catch {
      /* storage blocked: fall through and follow the system */
    }
    document.documentElement.classList.toggle('dark', mq.matches)
    cb()
  }
  mq.addEventListener('change', onSystem)
  return () => {
    listeners.delete(cb)
    mq.removeEventListener('change', onSystem)
  }
}
const read = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const readOnServer = (): Theme => 'dark'

function apply(next: Theme) {
  document.documentElement.classList.toggle('dark', next === 'dark')
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* storage blocked: the theme still changes for this visit */
  }
  listeners.forEach((l) => l())
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void } | null>(null)

/** The theme lives as a class on <html>, so every screen, overlay and portal draws in it. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, read, readOnServer)
  const toggle = () => apply(theme === 'dark' ? 'light' : 'dark')
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
