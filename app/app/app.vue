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

// Home hero is bottom-aligned (title, buttons, facts docked at the foot of a full-height photo). If the browser
// paints while the HTML is still streaming, the part of the hero that has arrived is laid out first and jumps up
// when the rest lands (CLS 0.37 in Lighthouse mobile). Hold the first paint until the hero has been parsed:
// `rel=expect` + `blocking=render` (Chromium 124+; other browsers ignore it). #hero-end is the hero's facts list (its
// last block); if it is missing, rendering simply waits for the end of the document.
const route = useRoute()
const baseName = useRouteBaseName()
useHead(() => (baseName(route) === 'index'
  ? { link: [{ key: 'expect-hero', rel: 'expect', href: '#hero-end', blocking: 'render' } as Record<string, string>] }
  : {}))

// Company + website structured data on every page
useJsonLd('business', () => businessJsonLd(lang.value, c.value.meta.description))
useJsonLd('website', () => websiteJsonLd(lang.value))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
