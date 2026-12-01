import { bad, bookingKinds, carSlugs, idParam, isoDate, money, text } from './validate'
import { bookingCols, q } from './db'

// Shared parsing + overlap check for creating and editing a booking.
export interface BookingInput {
  car_slug: string
  date_from: string
  date_to: string
  kind: string
  name: string | null
  phone: string | null
  note: string | null
  price_total: number | null
  inquiry_id: number | null
}

export function parseBooking(body: Record<string, unknown>): BookingInput {
  const car = body.car_slug
  if (typeof car !== 'string' || !carSlugs.has(car)) bad('Bad car')
  const from = isoDate(body.date_from)
  const to = isoDate(body.date_to)
  if (!from || !to) bad('Bad dates')
  if (to < from) bad('Return before pickup')
  const kind = (bookingKinds as readonly unknown[]).includes(body.kind) ? body.kind as string : 'booking'
  const inquiry = body.inquiry_id == null || body.inquiry_id === '' ? null : idParam(body.inquiry_id)
  return {
    car_slug: car, date_from: from, date_to: to, kind,
    name: text(body.name, 120), phone: text(body.phone, 40), note: text(body.note, 2000),
    price_total: body.price_total == null || body.price_total === '' ? null : money(body.price_total),
    inquiry_id: inquiry,
  }
}

/** Other periods for the same car that share at least one day. */
export function overlaps(b: BookingInput, exceptId?: number) {
  return q(
    `select ${bookingCols} from bookings where car_slug = $1 and date_from <= $3 and date_to >= $2 ${exceptId ? 'and id <> $4' : ''} order by date_from`,
    exceptId ? [b.car_slug, b.date_from, b.date_to, exceptId] : [b.car_slug, b.date_from, b.date_to],
  )
}

/** 409 with the clashing periods, unless the owner confirmed with `force`. */
export async function assertFree(b: BookingInput, force: unknown, exceptId?: number) {
  if (force === true) return
  const clash = await overlaps(b, exceptId)
  if (clash.length) throw createError({ statusCode: 409, statusMessage: 'Overlap', data: { clash } })
}
