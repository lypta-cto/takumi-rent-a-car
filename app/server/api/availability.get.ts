import { bad, isoDate } from '../utils/validate'
import { q } from '../utils/db'
// Public: which cars are taken in a date range (inclusive). Only car slugs go out — no names, no booking details.
export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const from = isoDate(query.from)
  const to = isoDate(query.to)
  if (!from || !to || to < from) bad('Bad dates')
  if (Date.parse(to) - Date.parse(from) > 400 * 86400000) bad('Range too long')

  const rows = await q<{ car_slug: string }>(
    'select distinct car_slug from bookings where date_from <= $2 and date_to >= $1',
    [from, to],
  )
  setHeader(event, 'Cache-Control', 'no-store')
  return { busy: rows.map(r => r.car_slug) }
})
