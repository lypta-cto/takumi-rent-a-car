import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import site from './site.config'
import { carImage, fleet } from './app/data/fleet'

// i18n is opt-in: `npm run enable:i18n -- sr en` installs @nuxtjs/i18n and writes i18n/config.json.
const pageCache = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const i18nFile = new URL('./i18n/config.json', import.meta.url)
const i18n = existsSync(i18nFile) ? JSON.parse(readFileSync(i18nFile, 'utf8')) : null

// Faces used above the fold get <link rel="preload">: Instrument Sans 400 body and 600 headline
// (latin + latin-ext for č ć š ž đ). Everything else loads on demand (font-display: swap).
const fontPreload: Record<string, { subsets: string[], weights: number[] }> = {
  'Instrument Sans': { subsets: ['latin', 'latin-ext'], weights: [400, 600] },
}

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
  ...(i18n
    ? {
        i18n: {
          ...i18n,
          // one source of truth for the origin (canonical + hreflang must match site.url)
          baseUrl: site.url,
          // copy lives in app/content/*.ts, the i18n message files are empty: no runtime message compiler / <i18n-t>
          bundle: { dropMessageCompiler: true, fullInstall: false },
        },
      }
    : {}),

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
        // The header wordmark is the LCP element on most pages (the hero photo is too low-detail to count) — fetch it first.
        { rel: 'preload', as: 'image', href: '/logo/takumi-wordmark.webp', type: 'image/webp', fetchpriority: 'high' },
      ],
      meta: [
        { name: 'theme-color', content: '#0F1C36' }, // = --field (navy header/footer)
      ],
    },
  },

  // Owner dashboard (/admin) — server secrets from env: NUXT_ADMIN_PASSWORD, NUXT_SESSION_PASSWORD (≥ 32 chars),
  // DATABASE_URL (Neon / any Postgres) or NUXT_DATABASE_URL. Without a database URL, local dev uses PGlite in .data/.
  runtimeConfig: { adminPassword: '', sessionPassword: '', databaseUrl: '', pgliteDir: process.env.NODE_ENV === 'production' ? '' : fileURLToPath(new URL('./.data/pglite', import.meta.url)) },

  routeRules: {
    // Dashboard: client-rendered, never indexed or cached.
    '/admin': { ssr: false, robots: 'noindex, nofollow', headers: { 'Cache-Control': 'no-store' } },
    '/admin/**': { ssr: false, robots: 'noindex, nofollow', headers: { 'Cache-Control': 'no-store' } },
    '/api/**': { headers: { 'Cache-Control': 'no-store' } },
    // Public pages: the HTML is the same for every visitor (no cookies, currency is applied in the browser), so the
    // Vercel CDN may keep it for an hour and serve a stale copy while it refreshes. Every deploy clears this cache.
    // The CDN keys on the full URL, so /flota?klasa=… filters are cached separately.
    ...Object.fromEntries(['/', '/flota', '/flota/**', '/kako-funkcionise', '/uslovi-i-cene', '/kontakt', '/en', '/en/**']
      .map(r => [r, { headers: { 'Cache-Control': pageCache } }])),
    // Photo credits: not a landing page — noindex (follow) and out of the sitemap, in both locales.
    '/fotografije': { robots: 'noindex, follow', headers: { 'Cache-Control': pageCache } },
    '/en/photos': { robots: 'noindex, follow', headers: { 'Cache-Control': pageCache } },
    // The /v2 draft of the home page was removed — keep old links working (also in vercel.json).
    '/v2': { redirect: { to: '/', statusCode: 301 } },
    '/v2/**': { redirect: { to: '/', statusCode: 301 } },
    '/en/v2': { redirect: { to: '/en', statusCode: 301 } },
    '/en/v2/**': { redirect: { to: '/en', statusCode: 301 } },
  },

  // Static pages come from the router (with sr/en alternates); car detail pages are listed here with explicit
  // alternates — `_i18nTransform` ignores the custom /en/fleet path from definePageMeta.
  sitemap: {
    // every URL is known at build time: prerender the XML instead of shipping a runtime generator
    zeroRuntime: true,
    exclude: ['/fotografije', '/en/photos', '/v2', '/en/v2', '/admin', '/admin/**', '/en/admin', '/en/admin/**'],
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
    families: site.fonts.map(f => ({ global: true, ...f, ...(fontPreload[f.name] ? { preload: fontPreload[f.name] } : {}) })),
    defaults: { weights: [400], styles: ['normal'] },
  },

  image: {
    quality: 80,
    format: ['avif', 'webp'],
    // On Vercel @nuxt/image switches to the `vercel` provider, which only serves widths listed in `screens`
    // (others are rounded up). CarImage asks for 400/800/1200/1600 — list them so srcset descriptors match.
    screens: { 'sm': 640, 'md': 768, 'lg': 1024, 'xl': 1280, '2xl': 1536, 'w400': 400, 'w800': 800, 'w1200': 1200, 'w1600': 1600 },
    // $img() ignores the global `quality`; provider defaults apply to every call (Vercel otherwise uses q=100).
    vercel: { modifiers: { quality: 80 }, minimumCacheTTL: 60 * 60 * 24 },
    ipx: { modifiers: { quality: 80 } },
  },
})
