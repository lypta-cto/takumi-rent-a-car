import { idParam } from '../../../utils/validate'
import { q } from '../../../utils/db'
import { requireAdmin } from '../../../utils/admin'
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(getRouterParam(event, 'id'))
  const rows = await q('delete from bookings where id = $1 returning id', [id])
  if (!rows.length) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return { ok: true }
})
