// Navigation utilities for Next.js migration
// These provide a compatibility layer for components using react-router-dom hooks

'use client'

import { useRouter, usePathname, useParams } from 'next/navigation'

export function useNavigate() {
  const router = useRouter()
  return (path: string) => router.push(path)
}

// Re-export Next.js navigation hooks
export { useRouter, usePathname, useParams }
