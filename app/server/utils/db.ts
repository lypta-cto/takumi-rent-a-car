import { mkdirSync } from 'node:fs'
import postgres from 'postgres'

// One tiny query helper for the inquiry/availability dashboard.
// Production: Postgres from DATABASE_URL (e.g. Neon via the Vercel integration) or NUXT_DATABASE_URL.
// Local dev without a URL: an embedded PGlite database in .data/pglite (devDependency, never bundled).
// The schema is created on first use (CREATE … IF NOT EXISTS) — no migration tool for two tables.

type Row = Record<string, unknown>
type Query = (text: string, params?: unknown[]) => Promise<Row[]>

const SCHEMA = `
create table if not exists inquiries (
  id serial primary key,
  created_at timestamptz not null default now(),
  source text not null,
  car_slug text,
  car_class text,
  date_from date,
  date_to date,
  location text,
  name text,
  phone text,
  note text,
  lang text,
  quote_total numeric(10,2),
  status text not null default 'new',
  admin_note text
);
create index if not exists inquiries_created on inquiries (created_at desc);
create table if not exists bookings (
  id serial primary key,
  created_at timestamptz not null default now(),
  car_slug text not null,
  date_from date not null,
  date_to date not null,
  kind text not null default 'booking',
  name text,
  phone text,
  note text,
  price_total numeric(10,2),
  inquiry_id integer references inquiries(id) on delete set null,
  constraint bookings_dates check (date_to >= date_from)
);
create index if not exists bookings_car_dates on bookings (car_slug, date_from, date_to);
`

let ready: Promise<Query> | undefined

async function connect(): Promise<Query> {
  const url = useRuntimeConfig().databaseUrl || process.env.DATABASE_URL || process.env.POSTGRES_URL
  if (url) {
    // Serverless: few connections, no prepared statements (works with poolers such as Neon / PgBouncer).
    const sql = postgres(url, { max: 3, idle_timeout: 20, prepare: false, ssl: /localhost|127\.0\.0\.1/.test(url) ? false : 'require' })
    await sql.unsafe(SCHEMA)
    return (text, params = []) => sql.unsafe(text, params as never[]) as unknown as Promise<Row[]>
  }
  if (import.meta.dev) {
    const { PGlite } = await import('@electric-sql/pglite')
    const dir = useRuntimeConfig().pgliteDir
    mkdirSync(dir, { recursive: true })
    const pg = new PGlite(dir)
    await pg.exec(SCHEMA)
    return async (text, params = []) => (await pg.query<Row>(text, params)).rows
  }
  throw createError({ statusCode: 503, statusMessage: 'Database not configured' })
}

/** Run a parameterised query ($1, $2 …) and get rows back. Dates come back as text when selected with ::text. */
export async function q<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  ready ??= connect().catch((e) => { ready = undefined; throw e })
  const run = await ready
  return run(text, params) as Promise<T[]>
}

/** SELECT list for bookings with dates as YYYY-MM-DD strings. */
export const bookingCols = `id, car_slug, date_from::text as date_from, date_to::text as date_to, kind, name, phone, note,
  price_total::float8 as price_total, inquiry_id, created_at`
export const inquiryCols = `id, created_at, source, car_slug, car_class, date_from::text as date_from, date_to::text as date_to,
  location, name, phone, note, lang, quote_total::float8 as quote_total, status, admin_note`
