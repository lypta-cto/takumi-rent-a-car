import type { MaybeRefOrGetter } from 'vue'
import { withBase } from 'ufo'
import site from '~~/site.config'
import { contact, fleet } from '~/data/fleet'

/** Absolute URL on the production domain, same shape as the i18n hreflang/canonical links (no trailing slash). */
export const absoluteUrl = (path: string) => withBase(path, site.url)

/** Drops the [[to-confirm]] markers from copy, keeping the text. */
export const plainText = (s: string) => s.replace(/\[\[(.+?)\]\]/g, '$1')

/** One <script type="application/ld+json">, deduped by key, reactive to locale/route. */
export function useJsonLd(key: string, data: MaybeRefOrGetter<Record<string, unknown> | null | undefined>) {
  useHead({
    script: computed(() => {
      const value = toValue(data)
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
  phone: true, // contact.phone (vizit karta)
  email: false, // contact.email
  street: false, // contact.address (street + number)
  hours: false, // add `openingHoursSpecification` below when confirmed (phone is said to be answered 0–24)
}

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
    'foundingDate': '2016',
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
    ...(confirmed.phone ? { telephone: contact.phone } : {}),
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
