import { fleet, classes } from '~/data/fleet'

// Shared types, labels and formatting for the owner dashboard (/admin, Serbian only).

export type InquiryStatus = 'new' | 'contacted' | 'confirmed' | 'declined'
export type BookingKind = 'booking' | 'service' | 'blocked'

export interface Inquiry {
  id: number
  created_at: string
  source: 'form' | 'calculator'
  car_slug: string | null
  car_class: string | null
  date_from: string | null
  date_to: string | null
  location: string | null
  name: string | null
  phone: string | null
  note: string | null
  lang: string
  quote_total: number | null
  status: InquiryStatus
  admin_note: string | null
  booking_id: number | null
}

export interface Booking {
  id?: number
  car_slug: string
  date_from: string
  date_to: string
  kind: BookingKind
  name: string | null
  phone: string | null
  note: string | null
  price_total: number | null
  inquiry_id?: number | null
}

export const statusLabel: Record<InquiryStatus, string> = { new: 'Novi', contacted: 'U kontaktu', confirmed: 'Potvrđen', declined: 'Odbijen' }
export const kindLabel: Record<BookingKind, string> = { booking: 'Rezervacija', service: 'Servis', blocked: 'Blokirano' }

export const adminCars = fleet.map(f => ({ slug: f.slug, name: `${f.brand} ${f.model}`, year: f.year, class: f.class }))
export const carName = (slug?: string | null) => adminCars.find(c => c.slug === slug)?.name ?? '—'
export const className = (id?: string | null) => classes.find(c => c.id === id)?.sr ?? null

const DAY = 86400000
export const toIso = (d: Date) => d.toISOString().slice(0, 10)
export const addDays = (iso: string, n: number) => toIso(new Date(Date.parse(`${iso}T00:00:00Z`) + n * DAY))
export const diffDays = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY)
/** Local "today" as YYYY-MM-DD (the owner is in Belgrade; the browser's clock is fine). */
export const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

const dShort = new Intl.DateTimeFormat('sr-Latn-RS', { day: 'numeric', month: 'numeric', timeZone: 'UTC' })
const dWeek = new Intl.DateTimeFormat('sr-Latn-RS', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'UTC' })
const dTime = new Intl.DateTimeFormat('sr-Latn-RS', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })
export const fmtShort = (iso?: string | null) => (iso ? dShort.format(new Date(`${iso}T00:00:00Z`)) : '—')
export const fmtWeek = (iso?: string | null) => (iso ? dWeek.format(new Date(`${iso}T00:00:00Z`)) : '—')
export const fmtTime = (ts: string) => dTime.format(new Date(ts))
export const fmtEur = (n?: number | null) => (n == null ? '—' : `${new Intl.NumberFormat('sr-Latn-RS', { maximumFractionDigits: 2 }).format(n)} €`)
export const daysLabel = (n: number) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'dan' : 'dana'}`

/** wa.me / tel links from whatever the customer typed (local 06x numbers become +381). */
export function phoneDigits(p?: string | null) {
  if (!p) return ''
  let d = p.replace(/[^\d+]/g, '')
  if (d.startsWith('+')) d = d.slice(1)
  else if (d.startsWith('00')) d = d.slice(2)
  else if (d.startsWith('0')) d = `381${d.slice(1)}`
  return d
}

/** $fetch for the admin API; a 401 sends the page back to the login form. */
export function useAdminApi() {
  const authed = useState<boolean | null>('admin-authed', () => null)
  async function api<T>(url: string, opts: Parameters<typeof $fetch>[1] = {}): Promise<T> {
    try {
      return await $fetch<T>(url, opts as never)
    }
    catch (e) {
      if ((e as { statusCode?: number }).statusCode === 401) authed.value = false
      throw e
    }
  }
  return { authed, api }
}
