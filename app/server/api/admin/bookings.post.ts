import { bookingCols, q } from '../../utils/db'
import { requireAdmin } from '../../utils/admin'
import { assertFree, parseBooking } from '../../utils/bookings'
// New booking / service / blocked period. Linked to an enquiry → that enquiry becomes "confirmed".
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const body = await readBody<Record<string, unknown>>(event).catch(() => null) ?? {}
  const b = parseBooking(body)
  await assertFree(b, body.force)
  const [row] = await q(
    `insert into bookings (car_slug, date_from, date_to, kind, name, phone, note, price_total, inquiry_id)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9) returning ${bookingCols}`,
    [b.car_slug, b.date_from, b.date_to, b.kind, b.name, b.phone, b.note, b.price_total, b.inquiry_id],
  )
  if (b.inquiry_id) await q(`update inquiries set status = 'confirmed' where id = $1`, [b.inquiry_id])
  setResponseStatus(event, 201)
  return row
})
