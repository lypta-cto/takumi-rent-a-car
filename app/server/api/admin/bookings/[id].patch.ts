import { idParam } from '../../../utils/validate'
import { bookingCols, q } from '../../../utils/db'
import { requireAdmin } from '../../../utils/admin'
import { assertFree, parseBooking } from '../../../utils/bookings'
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(getRouterParam(event, 'id'))
  const body = await readBody<Record<string, unknown>>(event).catch(() => null) ?? {}
  const b = parseBooking(body)
  await assertFree(b, body.force, id)
  const [row] = await q(
    `update bookings set car_slug = $1, date_from = $2, date_to = $3, kind = $4, name = $5, phone = $6, note = $7, price_total = $8
     where id = $9 returning ${bookingCols}`,
    [b.car_slug, b.date_from, b.date_to, b.kind, b.name, b.phone, b.note, b.price_total, id],
  )
  if (!row) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return row
})
