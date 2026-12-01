import { bad, isoDate } from '../../utils/validate'
import { bookingCols, q } from '../../utils/db'
import { requireAdmin } from '../../utils/admin'
// Bookings / service / blocked periods that touch [from, to] (inclusive).
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const query = getQuery(event)
  const from = isoDate(query.from)
  const to = isoDate(query.to)
  if (!from || !to || to < from) bad('Bad dates')
  return q(`select ${bookingCols} from bookings where date_from <= $2 and date_to >= $1 order by date_from, car_slug`, [from, to])
})
