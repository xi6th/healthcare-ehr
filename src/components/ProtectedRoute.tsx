'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { UserRole } from '@/contexts/AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: UserRole
  requiredPermission?: string
}

export function ProtectedRoute({ children, requiredRole, requiredPermission }: ProtectedRouteProps) {
  const { user, isAuthenticated, hasPermission, hasRole } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (requiredRole && !hasRole(requiredRole)) {
      router.push('/unauthorized')
      return
    }

    if (requiredPermission && !hasPermission(requiredPermission as any)) {
      router.push('/unauthorized')
      return
    }
  }, [isAuthenticated, requiredRole, requiredPermission, hasPermission, hasRole, router])

  if (!isAuthenticated) {
    return null // or loading spinner
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return null
  }

  if (requiredPermission && !hasPermission(requiredPermission as any)) {
    return null
  }

  return <>{children}</>
}
