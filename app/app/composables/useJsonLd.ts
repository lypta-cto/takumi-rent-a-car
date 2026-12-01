import type { MaybeRefOrGetter } from 'vue'
import { withBase } from 'ufo'
import site from '~~/site.config'
import { contact, fleet } from '~/data/fleet'

/** Absolute URL on the production domain, same shape as the i18n hreflang/canonical links (no trailing slash). */
export const absoluteUrl = (path: string) => withBase(path, site.url)

/**
 * Copy for structured data. Unconfirmed facts never go into JSON-LD: a string with any [[to-confirm]] part
 * comes back empty (dropping only the marked words would leave broken sentences such as „najmanje godine”).
 */
export const plainText = (s: string) => (/\[\[.+?\]\]/.test(s) ? '' : s)

type Ld = Record<string, unknown>
/** FAQPage: drop questions whose question or answer was unconfirmed (emptied by plainText); none left → no script. */
function confirmedOnly(value: Ld): Ld | null {
  if (value['@type'] !== 'FAQPage' || !Array.isArray(value.mainEntity)) return value
  const items = (value.mainEntity as Ld[]).filter(q => q.name && (q.acceptedAnswer as Ld | undefined)?.text)
  return items.length ? { ...value, mainEntity: items } : null
}

/** One <script type="application/ld+json">, deduped by key, reactive to locale/route. */
export function useJsonLd(key: string, data: MaybeRefOrGetter<Ld | null | undefined>) {
  useHead({
    script: computed(() => {
      const raw = toValue(data)
      const value = raw ? confirmedOnly(raw) : null
      return value
        ? [{
            key: `ld-${key}`,
            type: 'application/ld+json',
            // `<` escaped so copy can never close the script tag
            innerHTML: JSON.stringify({ '@context': 'https://schema.org', ...value }).replace(/</g, '\\u003c'),
          }]
        : []
    }),
  })
}

export const businessId = `${site.url}/#business`
export const websiteId = `${site.url}/#website`

/**
 * Facts not yet confirmed by the client stay OUT of structured data.
 * Flip each flag (and fill app/data/fleet.ts `contact`) once the client confirms it.
 */
const confirmed = {
  phone: true, // contact.phone + contact.phone2 (vizit karta)
  email: false, // contact.email
  street: false, // contact.address (street + number)
  hours: false, // add `openingHoursSpecification` below when confirmed (phone is said to be answered 0–24)
  founded: false, // „od 2016” came from the first brief, alongside facts that turned out wrong (Japanese-only fleet, cars < 3 years) — not on the site
}

/** Lowest and highest confirmed daily rate (data/fleet.ts, client price list 1.12.2026). */
const rates = fleet.flatMap(f => f.rates ?? [])
const priceRange = rates.length ? [Math.min(...rates), Math.max(...rates)] as const : null

/** AutoRental (LocalBusiness) — rendered on every page from app.vue. */
export function businessJsonLd(lang: 'sr' | 'en', description: string) {
  const city = lang === 'en' ? 'Belgrade' : 'Beograd'
  return {
    '@type': 'AutoRental',
    '@id': businessId,
    'name': site.name,
    'url': absoluteUrl(lang === 'en' ? '/en' : '/'),
    'description': description,
    'logo': absoluteUrl('/logo/takumi-badge.jpg'),
    'image': absoluteUrl(site.ogImage),
    ...(confirmed.founded ? { foundingDate: '2016' } : {}),
    ...(priceRange ? { priceRange: lang === 'en' ? `€${priceRange[0]}–€${priceRange[1]} per day` : `${priceRange[0]}–${priceRange[1]} € po danu` } : {}),
    'brand': [...new Set(fleet.map(f => f.brand))].map(name => ({ '@type': 'Brand', name })),
    'areaServed': [
      { '@type': 'City', 'name': city },
      { '@type': 'Airport', 'name': lang === 'en' ? 'Belgrade Nikola Tesla Airport' : 'Aerodrom Nikola Tesla Beograd', 'iataCode': 'BEG' },
    ],
    'address': {
      '@type': 'PostalAddress',
      ...(confirmed.street ? { streetAddress: contact.address } : {}),
      'addressLocality': lang === 'en' ? 'New Belgrade' : 'Novi Beograd',
      'addressRegion': city,
      'addressCountry': 'RS',
    },
    ...(confirmed.phone
      ? {
          telephone: contact.phone,
          contactPoint: [contact.phone, contact.phone2].map(telephone => ({
            '@type': 'ContactPoint',
            telephone,
            'contactType': 'reservations',
            'availableLanguage': ['sr', 'en'],
          })),
        }
      : {}),
    ...(confirmed.email ? { email: contact.email } : {}),
    'knowsLanguage': ['sr', 'en'],
  }
}

export function websiteJsonLd(lang: 'sr' | 'en') {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    'name': site.name,
    'url': absoluteUrl('/'),
    'inLanguage': lang === 'en' ? 'en' : 'sr-Latn-RS',
    'publisher': { '@id': businessId },
  }
}
