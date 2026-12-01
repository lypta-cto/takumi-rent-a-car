import { fleet, classes } from '~~/app/data/fleet'

export const carSlugs = new Set(fleet.map(f => f.slug))
export const classIds = new Set(classes.map(c => c.id))
export const inquiryStatuses = ['new', 'contacted', 'confirmed', 'declined'] as const
export const bookingKinds = ['booking', 'service', 'blocked'] as const

const ISO = /^\d{4}-\d{2}-\d{2}$/

export function isoDate(v: unknown): string | null {
  if (typeof v !== 'string' || !ISO.test(v)) return null
  const d = new Date(`${v}T00:00:00Z`)
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v ? null : v
}

/** Trimmed string up to `max` chars, or null when empty / not a string. */
export function text(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null
  const s = v.trim().slice(0, max)
  return s || null
}

export function money(v: unknown): number | null {
  const n = typeof v === 'string' ? Number(v.replace(',', '.')) : v
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n < 1_000_000 ? Math.round(n * 100) / 100 : null
}

export function bad(message: string): never {
  throw createError({ statusCode: 400, statusMessage: message })
}

export function idParam(v: unknown): number {
  const n = Number(v)
  if (!Number.isInteger(n) || n <= 0) bad('Bad id')
  return n
}
