<script setup lang="ts">
import site from '~~/site.config'

const { c, lang } = useSite()

// Canonical, hreflang (sr-Latn-RS / en / x-default), og:url and <html lang> from @nuxtjs/i18n.
// i18n's og:locale would be "sr_Latn_RS", which Facebook rejects — we set our own below.
const head = useLocaleHead({ seo: true })
useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: head.value.link,
  meta: (head.value.meta ?? []).filter(m => !String((m as { property?: string }).property ?? '').startsWith('og:locale')),
}))

/** Brand suffix, shortened (or dropped) so the full <title> stays within 60 characters. */
function titleTemplate(t?: string) {
  if (!t) return site.name
  if (t.includes('Takumi')) return t
  for (const suffix of [` · ${site.name}`, ' · Takumi']) {
    if (t.length + suffix.length <= 60) return t + suffix
  }
  return t
}

const ogLocale = { sr: 'sr_RS', en: 'en_GB' } as const
useSeoMeta({
  titleTemplate,
  description: () => c.value.meta.description,
  ogSiteName: site.name,
  ogType: 'website',
  ogLocale: () => ogLocale[lang.value],
  ogLocaleAlternate: () => [ogLocale[lang.value === 'en' ? 'sr' : 'en']],
  twitterCard: 'summary_large_image',
})

// Company + website structured data on every page
useJsonLd('business', () => businessJsonLd(lang.value, c.value.meta.description))
useJsonLd('website', () => websiteJsonLd(lang.value))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
