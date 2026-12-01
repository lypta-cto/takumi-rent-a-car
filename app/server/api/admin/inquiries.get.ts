import { inquiryStatuses } from '../../utils/validate'
import { inquiryCols, q } from '../../utils/db'
import { requireAdmin } from '../../utils/admin'
// Latest enquiries (max 300), optionally one status. Also the count of new ones for the tab badge.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const status = getQuery(event).status
  const filter = typeof status === 'string' && (inquiryStatuses as readonly string[]).includes(status)
  const items = await q(
    `select ${inquiryCols}, (select b.id from bookings b where b.inquiry_id = inquiries.id limit 1) as booking_id
     from inquiries ${filter ? 'where status = $1' : ''} order by created_at desc limit 300`,
    filter ? [status] : [],
  )
  const [counts] = await q<{ new: number }>(`select count(*)::int as new from inquiries where status = 'new'`)
  return { items, newCount: counts?.new ?? 0 }
})
