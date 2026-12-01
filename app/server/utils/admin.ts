import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

// Owner login for /admin: one shared password (NUXT_ADMIN_PASSWORD) and a sealed, httpOnly session cookie
// (NUXT_SESSION_PASSWORD, ≥ 32 chars). SameSite=strict + JSON bodies keep the admin API off cross-site requests.

export function adminSession(event: H3Event) {
  const { sessionPassword } = useRuntimeConfig(event)
  if (!sessionPassword || sessionPassword.length < 32) throw createError({ statusCode: 503, statusMessage: 'Admin not configured' })
  return useSession<{ admin?: boolean }>(event, {
    password: sessionPassword,
    name: 'takumi_admin',
    maxAge: 60 * 60 * 24 * 14,
    cookie: { httpOnly: true, secure: !import.meta.dev, sameSite: 'strict', path: '/' },
  })
}

export async function requireAdmin(event: H3Event) {
  const session = await adminSession(event)
  if (!session.data.admin) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
}

export function passwordMatches(event: H3Event, given: string) {
  const { adminPassword } = useRuntimeConfig(event)
  if (!adminPassword) return false
  const a = createHash('sha256').update(given).digest()
  const b = createHash('sha256').update(adminPassword).digest()
  return timingSafeEqual(a, b)
}
