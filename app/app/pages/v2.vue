<script setup lang="ts">
import { fleet, carImage } from '~/data/fleet'

// v2 draft of the home page (bydrive layout) at /v2 and /en/v2 — own layout, header, footer and scoped
// tokens (.v2 in main.css), so the live site is untouched. noindex until it replaces the home page.
definePageMeta({ layout: 'v2', i18n: { paths: { en: '/v2' } } })
const { c, lp, lang, eur, waLink, contact, rich } = useSite()
usePageSeo({ title: c.value.meta.title, description: c.value.meta.description, noindex: true })

const router = useRouter()
const q = ref('')
const fleetPath = computed(() => lp('flota'))
function search() {
  const v = q.value.trim()
  router.push({ path: fleetPath.value, query: v ? { q: v } : {} })
}

const carLink = (slug: string) => lp({ name: 'flota-slug', params: { slug } })
const name = (slug: string) => { const f = fleet.find(x => x.slug === slug)!; return `${f.brand} ${f.model}` }
// Six most requested models, one composite photo each (Takumi cut-out on a blurred Belgrade scene)
const popular = ['toyota-yaris-hybrid', 'toyota-corolla-sedan', 'mazda-cx-5', 'toyota-rav4', 'lexus-nx-350h', 'lexus-rx-450h']
  .map(slug => fleet.find(f => f.slug === slug)!)

/** /images/<path>.webp with the 1200w variant where one exists (scenes). */
const img = (p: string) => ({
  src: `/images/${p}.webp`,
  srcset: p.startsWith('scenes/') ? `/images/${p}-1200.webp 1200w, /images/${p}.webp 2400w` : undefined,
})

const mapOn = ref(false)
const mapSrc = 'https://maps.google.com/maps?q=Aerodrom%20Nikola%20Tesla%20Beograd&z=11&output=embed'
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
</script>

<template>
  <div>
    <!-- Hero: full-bleed photo under the white header; top fades to white so the black title reads -->
    <section class="relative isolate overflow-hidden">
      <!-- Temporary composite: Takumi Lexus RX cut-out in front of Belgrade Nikola Tesla Airport (both Wikimedia Commons, see /fotografije) -->
      <picture>
        <source media="(max-width: 640px)" srcset="/images/comp/hero-home-m.webp" width="1000" height="1500">
        <img
          src="/images/comp/hero-home.webp" srcset="/images/comp/hero-home-1200.webp 1200w, /images/comp/hero-home.webp 2400w" sizes="100vw"
          alt="" width="2400" height="1500" fetchpriority="high"
          class="absolute inset-0 -z-10 size-full object-cover object-[50%_100%]"
        >
      </picture>
      <div class="wrap flex min-h-[clamp(760px,calc(100svh-76px),940px)] flex-col items-center pb-[420px] pt-[clamp(56px,9vh,96px)] text-center max-sm:min-h-[700px] max-sm:pb-[300px]">
        <h1 class="max-w-[22ch] text-step-5 leading-[1.2]">{{ c.home.title }}</h1>
        <p class="mt-2 max-w-[64ch] text-step-0">{{ c.home.text }}</p>
        <form
          role="search" :action="fleetPath" method="get"
          class="mt-[clamp(24px,4vh,40px)] flex h-20 w-full max-w-[748px] items-center gap-3 rounded-[var(--radius-s)] bg-ground/85 pl-5 pr-4 shadow-[0_1px_2px_rgba(0,0,0,.04)] backdrop-blur-md max-sm:h-[72px] max-sm:pl-4 max-sm:pr-3"
          @submit.prevent="search"
        >
          <label for="hero-q" class="sr-only">{{ c.home.searchLabel }}</label>
          <input
            id="hero-q" v-model="q" name="q" type="search" autocomplete="off" :placeholder="c.home.searchPh"
            class="h-full min-w-0 flex-1 bg-transparent text-[1rem] font-bold placeholder:text-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          >
          <button type="submit" class="inline-flex size-[46px] shrink-0 items-center justify-center rounded-[8px] bg-ink text-ground transition-[scale,background-color] duration-[var(--dur-fast)] hover:bg-ink/85 active:scale-95" :aria-label="c.home.searchBtn">
            <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z" /></svg>
          </button>
        </form>
      </div>
    </section>

    <!-- Brands / models row (the reference's row of grey marques → our 11 models, grey until hovered) -->
    <section class="wrap pt-[clamp(64px,7vw,100px)] text-center">
      <h2 v-reveal class="text-step-3">{{ c.home.brandsTitle }}</h2>
      <p class="mt-1 text-ink-muted">{{ c.home.brandsText }}</p>
      <ul class="mx-auto mt-8 grid max-w-[1140px] grid-cols-4 items-center gap-x-4 gap-y-6 sm:grid-cols-6 lg:grid-cols-11">
        <li v-for="f in fleet" :key="f.slug">
          <NuxtLink :to="carLink(f.slug)" class="group block rounded-[var(--radius-s)] p-1" :aria-label="`${f.brand} ${f.model}`" :title="`${f.brand} ${f.model}`">
            <img :src="carImage(f.slug)" alt="" width="1600" height="900" loading="lazy" class="mx-auto h-auto w-full max-w-[96px] opacity-55 grayscale transition-[filter,opacity] duration-[var(--dur-base)] group-hover:opacity-100 group-hover:grayscale-0">
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- Popular models -->
    <section class="wrap pt-[clamp(64px,7vw,100px)]">
      <div class="text-center">
        <h2 v-reveal class="text-step-3">{{ c.home.modelsTitle }}</h2>
        <p class="mt-1 text-ink-muted">{{ c.home.modelsText }}</p>
        <NuxtLink :to="lp('flota')" class="btn btn-dark mt-5">{{ c.home.modelsCta }}</NuxtLink>
      </div>
      <ul class="mx-auto mt-12 grid max-w-[1140px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(f, i) in popular" :key="f.slug" v-reveal="(i % 3) * 70">
          <NuxtLink :to="carLink(f.slug)" class="group relative block aspect-[2/3] overflow-hidden rounded-[var(--radius-m)] bg-field text-on-photo max-sm:aspect-[4/5]">
            <img :src="`/images/comp/card-${f.slug}.webp`" :alt="`${f.brand} ${f.model}`" width="900" height="1200" loading="lazy" class="absolute inset-0 size-full object-cover object-[62%_50%] transition-[scale] duration-[600ms] ease-[var(--ease-out)] group-hover:scale-[1.03]">
            <div class="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--wash)_72%,transparent),transparent)]" aria-hidden="true" />
            <span v-if="f.priceFrom" class="absolute right-4 top-4 rounded-full bg-ground/90 px-3 py-1.5 text-[0.8125rem] font-bold text-ink backdrop-blur transition-[opacity,translate] duration-[var(--dur-base)] lg:-translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
              <span class="tnum">{{ c.picks.from }} {{ eur(f.priceFrom) }}</span> {{ c.picks.perDay }}
            </span>
            <div class="absolute inset-x-0 bottom-0 p-6">
              <h3 class="text-[1.125rem] font-extrabold tracking-[-0.01em]">{{ f.brand }} {{ f.model }}</h3>
              <p class="mt-1 flex items-center gap-2 text-[0.875rem] text-on-photo/90">
                <template v-for="(s, j) in c.home.specs(f.transmission[lang], f.fuel[lang])" :key="s">
                  <span v-if="j" class="size-[3px] rounded-full bg-current" aria-hidden="true" />{{ s }}
                </template>
              </p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- Why Takumi: tall photos with a frosted text card (top, bottom, top) -->
    <section class="wrap pt-[clamp(80px,8vw,120px)]">
      <div class="text-center">
        <h2 v-reveal class="text-step-3">{{ c.home.trustTitle }}</h2>
        <p class="mt-1 text-ink-muted">{{ c.home.trustText }}</p>
      </div>
      <ul class="mx-auto mt-12 grid max-w-[1140px] gap-6 md:grid-cols-3">
        <li v-for="(t, i) in c.home.trust" :key="t.title" v-reveal="i * 70" class="relative flex aspect-[2/3] overflow-hidden rounded-[var(--radius-m)] bg-surface p-6 max-md:aspect-[4/5]" :class="t.pos === 'bottom' ? 'items-end' : 'items-start'">
          <img v-bind="img(t.image)" sizes="(min-width: 768px) 33vw, 100vw" alt="" loading="lazy" class="absolute inset-0 size-full object-cover">
          <div class="relative w-full rounded-[var(--radius-s)] bg-ground/72 p-6 backdrop-blur-xl">
            <h3 class="text-[1.125rem] font-extrabold">{{ t.title }}</h3>
            <p class="mt-1.5 text-[0.8125rem] leading-[1.6]">{{ t.text }}</p>
          </div>
        </li>
      </ul>
    </section>

    <!-- Questions, laid out like the reference's review cards (no invented reviews) -->
    <section class="wrap pt-[clamp(80px,8vw,120px)]">
      <div class="text-center">
        <h2 v-reveal class="text-step-3">{{ c.home.faqTitle }}</h2>
        <p class="mt-1 text-ink-muted">{{ c.home.faqText }}</p>
      </div>
      <ul class="mx-auto mt-12 grid max-w-[1140px] gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-3 lg:[mask-image:linear-gradient(90deg,transparent,#000_3%,#000_97%,transparent)]">
        <li v-for="(f, i) in c.faq.items" :key="f.q" v-reveal="(i % 3) * 70" class="flex flex-col rounded-[var(--radius-m)] border border-line bg-ground p-3">
          <div class="flex items-center justify-between px-3 pt-2">
            <p class="text-[0.75rem] text-ink-muted">{{ c.home.faqLabel }}</p>
            <span class="tnum rounded-full border border-line px-3 py-1 text-[0.75rem] font-bold">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="px-3 pb-5 pt-4 text-[1rem] font-bold leading-[1.6] tracking-normal">{{ f.q }}</h3>
          <p class="mt-auto rounded-[8px] bg-surface p-4 text-[0.875rem] leading-[1.6]" v-html="rich(f.a)" />
        </li>
      </ul>
      <div class="mt-8 flex justify-center">
        <a :href="waLink(c.search.hello)" class="btn btn-dark">{{ c.faq.cta }}</a>
      </div>
    </section>

    <!-- Guides (the reference's articles row → links into our own pages) -->
    <section class="wrap pt-[clamp(80px,8vw,120px)]">
      <div class="text-center">
        <h2 v-reveal class="text-step-3">{{ c.home.guidesTitle }}</h2>
        <p class="mt-1 text-ink-muted">{{ c.home.guidesText }}</p>
        <NuxtLink :to="lp('kako-funkcionise')" class="btn btn-dark mt-5">{{ c.home.guidesCta }}</NuxtLink>
      </div>
      <ul class="mx-auto mt-12 grid max-w-[1140px] gap-6 md:grid-cols-3">
        <li v-for="(g, i) in c.home.guides" :key="g.title" v-reveal="i * 70">
          <NuxtLink :to="lp(g.to)" class="group relative flex aspect-[364/584] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] bg-field p-8 text-on-photo max-md:aspect-[4/5]">
            <img v-bind="img(g.image)" sizes="(min-width: 768px) 33vw, 100vw" alt="" loading="lazy" class="absolute inset-0 size-full object-cover transition-[scale] duration-[600ms] ease-[var(--ease-out)] group-hover:scale-[1.03]">
            <div class="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--wash)_80%,transparent)_0%,color-mix(in_srgb,var(--wash)_25%,transparent)_45%,transparent_70%)]" aria-hidden="true" />
            <span class="relative self-start rounded-full bg-ink px-4 py-2 text-[0.8125rem] font-bold text-ground">{{ g.tag }}</span>
            <div class="relative">
              <h3 class="text-[1.5rem] font-extrabold leading-[1.35]">{{ g.title }}</h3>
              <p class="mt-3 text-[0.875rem] leading-[1.65] text-on-photo/90">{{ g.text }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- Where to find us: map (loads on click) + contact cards -->
    <section class="wrap pt-[clamp(80px,8vw,120px)]">
      <div class="text-center">
        <h2 v-reveal class="text-step-3">{{ c.home.contactTitle }}</h2>
        <p class="mt-1 text-ink-muted">{{ c.home.contactText }}</p>
      </div>
      <div class="relative isolate mx-auto mt-6 h-[clamp(320px,34vw,420px)] max-w-[1280px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_55%,transparent_100%)]">
        <iframe v-if="mapOn" :src="mapSrc" :title="c.home.mapTitle" class="size-full border-0 grayscale-[.35]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" />
        <div v-else class="relative flex size-full flex-col items-center justify-center gap-3">
          <img v-bind="img('scenes/novi-beograd')" sizes="100vw" alt="" loading="lazy" class="absolute inset-0 -z-10 size-full object-cover opacity-80 grayscale-[.6]">
          <button type="button" class="btn btn-light gap-2" @click="mapOn = true">
            <svg viewBox="0 0 24 24" class="size-4" fill="none" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" stroke="currentColor" stroke-width="1.8" /><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.8" /></svg>
            {{ c.home.mapLoad }}
          </button>
          <p class="rounded-full bg-ground/85 px-3 py-1 text-[0.75rem] text-ink-muted backdrop-blur">{{ c.home.mapNote }}</p>
        </div>
      </div>
      <div class="mx-auto -mt-2 grid max-w-[788px] gap-6 md:grid-cols-[406fr_358fr]">
        <div class="relative flex min-h-[200px] flex-col rounded-[var(--radius-m)] border border-line bg-ground p-6">
          <h3 class="text-[1rem] font-bold">{{ c.home.office }}</h3>
          <p class="mt-2 text-[0.875rem] leading-[1.6]"><span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span><br>{{ c.meta.city }}<br><span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span></p>
          <svg viewBox="0 0 24 24" class="absolute bottom-6 right-6 size-5 text-ink-muted" fill="none" aria-hidden="true"><path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </div>
        <div class="grid gap-6">
          <a :href="tel" class="group flex items-end justify-between rounded-[var(--radius-m)] border border-line bg-ground p-6 transition-colors duration-[var(--dur-fast)] hover:border-ink">
            <span><span class="tnum block text-[1rem] font-bold"><span class="tbd" :data-tbd="c.tbd">{{ contact.phone }}</span></span><span class="mt-1 block text-[0.875rem]">{{ c.home.call }}</span></span>
            <svg viewBox="0 0 24 24" class="size-5 text-ink-muted" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2ZM15 3v6h6M21 3l-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <a :href="`mailto:${contact.email}`" class="group flex items-end justify-between rounded-[var(--radius-m)] border border-line bg-ground p-6 transition-colors duration-[var(--dur-fast)] hover:border-ink">
            <span><span class="block text-[1rem] font-bold"><span class="tbd" :data-tbd="c.tbd">{{ contact.email }}</span></span><span class="mt-1 block text-[0.875rem]">{{ c.home.mail }}</span></span>
            <svg viewBox="0 0 24 24" class="size-5 text-ink-muted" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6" /><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
