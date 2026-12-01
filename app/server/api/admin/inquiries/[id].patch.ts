import { bad, idParam, inquiryStatuses, text } from '../../../utils/validate'
import { inquiryCols, q } from '../../../utils/db'
import { requireAdmin } from '../../../utils/admin'
// Change an enquiry's status and/or the owner's internal note.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(getRouterParam(event, 'id'))
  const body = await readBody<Record<string, unknown>>(event).catch(() => null) ?? {}
  const sets: string[] = []
  const params: unknown[] = []
  if ('status' in body) {
    if (!(inquiryStatuses as readonly unknown[]).includes(body.status)) bad('Bad status')
    params.push(body.status); sets.push(`status = $${params.length}`)
  }
  if ('admin_note' in body) {
    params.push(text(body.admin_note, 2000)); sets.push(`admin_note = $${params.length}`)
  }
  if (!sets.length) bad('Nothing to change')
  params.push(id)
  const [row] = await q(`update inquiries set ${sets.join(', ')} where id = $${params.length} returning ${inquiryCols}`, params)
  if (!row) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return row
})
