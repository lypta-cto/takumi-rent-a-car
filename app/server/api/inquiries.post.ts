import { bad, carSlugs, classIds, isoDate, text } from '../utils/validate'
import { q } from '../utils/db'
import { fleet, tierIndex } from '~~/app/data/fleet'

// Public: the site saves every enquiry here before it opens WhatsApp (form on contact/car pages, calculator CTA).
// The visitor's flow never depends on this call — if it fails, WhatsApp still opens.
export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => null)
  if (!body || typeof body !== 'object') bad('Bad body')
  if (text(body.website, 200)) return { ok: true } // honeypot: bots fill every field

  const source = body.source === 'calculator' ? 'calculator' : 'form'
  const carSlug = typeof body.car === 'string' && carSlugs.has(body.car) ? body.car : null
  const carClass = typeof body.carClass === 'string' && classIds.has(body.carClass) ? body.carClass : null
  const from = isoDate(body.from)
  const to = isoDate(body.to)
  if (from && to && to < from) bad('Return before pickup')
  const name = text(body.name, 120)
  const phone = text(body.phone, 40)
  if (phone && !/^[+\d][\d\s()./-]{5,}$/.test(phone)) bad('Bad phone')
  if (source === 'form' && (!from || !to)) bad('Dates required')

  // Price is recomputed here from the price list — never taken from the browser.
  const car = carSlug ? fleet.find(f => f.slug === carSlug) : undefined
  // Same rule as the site's calculator (daysBetween): a same-day return counts as one day.
  const days = from && to ? Math.max(1, Math.round((Date.parse(to) - Date.parse(from)) / 86400000)) : 0
  const total = car?.rates && days > 0 ? car.rates[tierIndex(days)] * days : null

  const [row] = await q<{ id: number }>(
    `insert into inquiries (source, car_slug, car_class, date_from, date_to, location, name, phone, note, lang, quote_total)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) returning id`,
    [source, carSlug, carClass ?? car?.class ?? null, from, to, text(body.location, 80), name, phone, text(body.note, 1000), body.lang === 'en' ? 'en' : 'sr', total],
  )
  setResponseStatus(event, 201)
  return { ok: true, id: row!.id }
})
