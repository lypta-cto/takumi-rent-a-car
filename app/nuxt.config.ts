import { existsSync, readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import site from './site.config'
import { carImage, fleet } from './app/data/fleet'

// i18n is opt-in: `npm run enable:i18n -- sr en` installs @nuxtjs/i18n and writes i18n/config.json.
const i18nFile = new URL('./i18n/config.json', import.meta.url)
const i18n = existsSync(i18nFile) ? JSON.parse(readFileSync(i18nFile, 'utf8')) : null

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'motion-v/nuxt',
    ...(i18n ? ['@nuxtjs/i18n'] : []),
  ],
  ...(i18n ? { i18n } : {}),

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  site: { url: site.url, name: site.name, description: site.description, defaultLocale: 'sr', trailingSlash: false },

  app: {
    head: {
      htmlAttrs: { lang: 'sr-Latn-RS' },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#FFFFFF' }, // = --ground
      ],
    },
  },

  // Photo credits: not a landing page — noindex (follow) and out of the sitemap, in both locales.
  routeRules: {
    '/fotografije': { robots: 'noindex, follow' },
    '/en/photos': { robots: 'noindex, follow' },
    '/v2': { robots: 'noindex, follow' },
    '/en/v2': { robots: 'noindex, follow' },
  },

  // Static pages come from the router (with sr/en alternates); car detail pages are listed here with explicit
  // alternates — `_i18nTransform` ignores the custom /en/fleet path from definePageMeta.
  sitemap: {
    exclude: ['/fotografije', '/en/photos', '/v2', '/en/v2'],
    urls: fleet.flatMap((car) => {
      const sr = `/flota/${car.slug}`
      const en = `/en/fleet/${car.slug}`
      const alternatives = [
        { hreflang: 'sr-Latn-RS', href: sr },
        { hreflang: 'en', href: en },
        { hreflang: 'x-default', href: sr },
      ]
      const images = [{ loc: carImage(car.slug) }]
      return [{ loc: sr, alternatives, images }, { loc: en, alternatives, images }]
    }),
  },

  // Families come from DESIGN.md; @nuxt/fonts downloads and self-hosts them (no Google Fonts hotlink).
  fonts: {
    // global: emit @font-face even though the family is only referenced through a CSS variable
    families: site.fonts.map(f => ({ global: true, ...f })),
    defaults: { weights: [400], styles: ['normal'] },
  },

  image: { quality: 80, format: ['avif', 'webp'] },
})
