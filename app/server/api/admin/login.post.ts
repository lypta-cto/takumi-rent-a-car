import { adminSession, passwordMatches } from '../../utils/admin'
export default defineEventHandler(async (event) => {
  if (!useRuntimeConfig(event).adminPassword) throw createError({ statusCode: 503, statusMessage: 'Admin not configured' })
  const body = await readBody<{ password?: unknown }>(event).catch(() => null)
  const given = typeof body?.password === 'string' ? body.password : ''
  if (!given || !passwordMatches(event, given)) {
    await new Promise(r => setTimeout(r, 600)) // slow down guessing
    throw createError({ statusCode: 401, statusMessage: 'Wrong password' })
  }
  const session = await adminSession(event)
  await session.update({ admin: true })
  return { ok: true }
})
