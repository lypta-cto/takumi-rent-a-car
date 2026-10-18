import site from '~~/site.config'
import { carImage, fleet } from '~/data/fleet'

/** Pages that render <Faq /> — they also get FAQPage structured data. */
const FAQ_PAGES = ['index', 'uslovi-i-cene']

/** Breadcrumb label for each inner page (route base name → copy). */
const crumbLabel = (c: ReturnType<typeof useSite>['c']['value'], name: string): string | undefined => ({
  'flota': c.nav.fleet,
  'kako-funkcionise': c.nav.how,
  'uslovi-i-cene': c.nav.terms,
  'kontakt': c.nav.contact,
} as Record<string, string>)[name]

/**
 * Per-page SEO: title, description, OG/Twitter, robots, breadcrumbs and FAQ structured data.
 * Call once in every page. Canonical, hreflang and og:url come from @nuxtjs/i18n (app.vue).
 *
 * The SEO title/description per locale live in content `meta.pages[<route name>]` (car pages: `meta.car()`),
 * and win over `opts` so they stay keyword-aware and switch with the locale; `opts` is the fallback.
 */
export function usePageSeo(opts: { title?: string, description?: string, image?: string, noindex?: boolean }) {
  const route = useRoute()
  const routeName = useRouteBaseName()
  const { c, lang, lp, className } = useSite()

  const name = computed(() => routeName(route) ?? '')
  const car = computed(() => name.value === 'flota-slug' ? fleet.find(f => f.slug === route.params.slug) : undefined)

  const seo = computed(() => {
    const k = car.value
    if (k) {
      const carName = `${k.brand} ${k.model}`
      return {
        ...c.value.meta.car(carName, className(k.class).split(' · ')[0]!, k.year, k.fuel[lang.value], k.transmission[lang.value]),
        image: { url: carImage(k.slug), width: 1600, height: 900, type: 'image/webp' as const, alt: carName },
      }
    }
    const page = c.value.meta.pages[name.value]
    return {
      title: page?.title ?? opts.title,
      description: page?.description ?? opts.description ?? c.value.meta.description ?? site.description,
      image: opts.image
        ? { url: opts.image, alt: page?.title ?? opts.title ?? site.name }
        : { url: lang.value === 'en' ? '/og-en.jpg' : site.ogImage, width: 1200, height: 630, type: 'image/jpeg' as const, alt: c.value.meta.title },
    }
  })

  useSeoMeta({
    title: () => seo.value.title,
    description: () => seo.value.description,
    ogTitle: () => seo.value.title ?? site.name,
    ogDescription: () => seo.value.description,
    ogImage: () => ({ ...seo.value.image, url: absoluteUrl(seo.value.image.url) }),
    twitterTitle: () => seo.value.title ?? site.name,
    twitterDescription: () => seo.value.description,
    twitterImage: () => ({ url: absoluteUrl(seo.value.image.url), alt: seo.value.image.alt }),
    robots: opts.noindex ? 'noindex, follow' : undefined,
  })

  if (opts.noindex) return

  // BreadcrumbList on inner pages: Home › Page (› Car)
  useJsonLd('breadcrumbs', () => {
    if (name.value === 'index') return null
    const trail: { name: string, path: string }[] = [{ name: c.value.meta.home, path: lp('index') }]
    if (car.value) {
      trail.push({ name: c.value.nav.fleet, path: lp('flota') })
      trail.push({ name: `${car.value.brand} ${car.value.model}`, path: lp({ name: 'flota-slug', params: { slug: car.value.slug } }) })
    }
    else {
      const label = crumbLabel(c.value, name.value) ?? seo.value.title
      if (!label) return null
      trail.push({ name: label, path: lp(name.value) })
    }
    return {
      '@type': 'BreadcrumbList',
      'itemListElement': trail.map((t, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': t.name, 'item': absoluteUrl(t.path) })),
    }
  })

  // FAQPage — mirrors the visible <Faq /> copy, without the [[to-confirm]] markers
  useJsonLd('faq', () => FAQ_PAGES.includes(name.value)
    ? {
        '@type': 'FAQPage',
        'inLanguage': lang.value === 'en' ? 'en' : 'sr-Latn-RS',
        'mainEntity': c.value.faq.items.map(f => ({
          '@type': 'Question',
          'name': plainText(f.q),
          'acceptedAnswer': { '@type': 'Answer', 'text': plainText(f.a) },
        })),
      }
    : null)
}
