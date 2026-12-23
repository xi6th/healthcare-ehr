/**
 * The one statement of who may open what. The sidebar, search, mobile menu, dashboard links and the
 * page guard all read it. It runs in the browser, so it shapes the portals but is not security: the
 * records themselves still need checking on a server.
 */
import type { UserRole } from '@/contexts/AuthContext'

const SHARED = ['/', '/insights', '/settings']

const PORTALS: Record<UserRole, { name: string; pages: string[] | 'all'; except?: RegExp }> = {
  admin: { name: 'Admin portal', pages: 'all', except: /^\/my(\/|$)/ },
  doctor: {
    name: 'Doctor portal',
    pages: ['/patients', '/vitals', '/clinical-notes', '/treatment-plans', '/appointments', '/telemedicine', '/messages', '/e-prescribing', '/orders', '/labs', '/blood-donors', '/consultants'],
  },
  nurse: {
    name: 'Nurse portal',
    pages: ['/patients', '/vitals', '/clinical-notes', '/treatment-plans', '/appointments', '/messages', '/orders', '/labs', '/blood-donors'],
    // Nurses read orders, results and plans; they do not raise or change them.
    except: /^\/(patients\/new|(orders|labs|treatment-plans|blood-donors)\/(new|[^/]+\/edit))/,
  },
  receptionist: {
    name: 'Front desk portal',
    pages: ['/patients', '/appointments', '/messages', '/billing'],
    // Reception can register and find patients, but not open the clinical record.
    except: /^\/patients\/[^/]+\/edit/,
  },
  // Every other page lists all patients, so a patient gets only pages about themselves.
  patient: { name: 'Patient portal', pages: ['/my'] },
}

export const portalName = (role: UserRole) => PORTALS[role].name

export function canAccess(role: UserRole | undefined, href: string) {
  const portal = role && PORTALS[role]
  if (!portal) return false
  const path = href.split(/[?#]/)[0]
  if (portal.except?.test(path)) return false
  if (portal.pages === 'all') return true
  return SHARED.includes(path) || portal.pages.some((p) => path === p || path.startsWith(p + '/'))
}
