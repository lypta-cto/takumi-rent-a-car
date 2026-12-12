<script setup lang="ts">
import { fleet } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

// v3 home — follows the client's reference (rentacar-belgrade.com) section by section and in layout;
// palette, type, icons, photos, copy and motion are our own. No invented stats or reviews.
const { c, lp, waLink, contact, rich } = useSite()
usePageSeo({ title: c.value.meta.title, description: c.value.meta.description })
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const ic = (n: string) => n as IconName
// Hero background: a still photo with a Ken Burns drift (client preferred it to the steering-wheel video).
const heroScene = 'hero'
/** Heading split so the last word can carry the accent colour (as in the reference). */
const split = (t: string) => { const i = t.trimEnd().lastIndexOf(' '); return i < 0 ? ['', t] : [t.slice(0, i + 1), t.slice(i + 1)] }

const { el: stepsEl, hidden: stepsHidden } = useSeen()
const { el: whyEl, hidden: whyHidden } = useSeen('0px 0px -20% 0px')
const openFaq = ref<number | null>(0)
</script>

<template>
  <div>
    <!-- Hero: full-bleed clip with a dark wash from the left; title, action, three facts docked at the foot -->
    <section class="on-photo relative isolate flex min-h-[max(640px,min(100svh,980px))] items-end overflow-hidden bg-field text-on-photo">
      <!-- Photo is composed wide with the car on the right: desktop pins the right edge, phones and tablets centre on the car's front -->
      <div class="hero-media absolute inset-0 -z-10 [--hero-pos:88%_60%] lg:[--hero-pos:100%_60%]">
        <Scene :name="heroScene" wash="none" eager position="var(--hero-pos)" />
      </div>
      <div class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--wash)_88%,transparent)_0%,color-mix(in_srgb,var(--wash)_62%,transparent)_36%,color-mix(in_srgb,var(--wash)_30%,transparent)_70%,color-mix(in_srgb,var(--wash)_20%,transparent)_100%)] max-md:bg-[linear-gradient(0deg,color-mix(in_srgb,var(--wash)_94%,transparent)_0%,color-mix(in_srgb,var(--wash)_72%,transparent)_50%,color-mix(in_srgb,var(--wash)_20%,transparent)_100%)]" aria-hidden="true" />
      <div class="wrap w-full pb-8 pt-32 sm:pb-10">
        <p class="hero-in inline-flex items-center gap-2.5 rounded-full bg-wash/55 py-1.5 pl-2 pr-4 text-[0.8125rem] font-medium tracking-[0.02em] ring-1 ring-on-photo/15" style="--d: 80ms">
          <span class="flex gap-[3px]" aria-hidden="true"><span v-for="i in 3" :key="i" class="h-3 w-[3px] skew-x-[-18deg] rounded-[1px] bg-accent" /></span>
          {{ c.home.eyebrow }}
        </p>
        <h1 class="hero-in mt-6 max-w-[16ch] text-step-5" style="--d: 160ms">{{ c.home.title }} <span class="text-accent">{{ c.home.titleAccent }}</span></h1>
        <p class="hero-in mt-6 max-w-[52ch] text-step-0 text-on-photo/85" style="--d: 260ms">{{ c.home.text }}</p>
        <div class="hero-in mt-8 flex flex-wrap gap-3 max-sm:[&>*]:w-full" style="--d: 340ms">
          <NuxtLink :to="lp('flota')" class="btn btn-accent group min-h-12 px-6 text-[1rem]">
            <Icon name="car" class="size-5" />{{ c.home.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
          </NuxtLink>
          <a href="#kalkulator" class="btn min-h-12 bg-wash/50 px-6 text-[1rem] ring-1 ring-on-photo/25 hover:bg-wash/70">
            <Icon name="currency-eur" class="size-5 text-accent" />{{ c.pricing.title }}
          </a>
        </div>
        <ul id="hero-end" class="mt-12 grid gap-2 sm:grid-cols-3 lg:mx-auto lg:max-w-[880px]">
          <li v-for="(ch, i) in c.home.chips" :key="ch.title" class="hero-in flex items-center gap-3 rounded-[var(--radius-s)] bg-wash/65 p-3 ring-1 ring-on-photo/12" :style="{ '--d': `${480 + i * 90}ms` }">
            <span class="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-accent/20 text-accent"><Icon :name="ic(ch.icon)" class="size-5" /></span>
            <span class="leading-tight"><span class="block text-[0.9375rem] font-semibold">{{ ch.title }}</span><span class="text-[0.8125rem] text-on-photo/70">{{ ch.text }}</span></span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Fleet -->
    <section class="wrap pt-[var(--section)]">
      <div class="mx-auto max-w-[44rem] text-center">
        <p v-reveal class="eyebrow justify-center">{{ c.nav.fleet }}</p>
        <h2 v-reveal class="mt-3 text-step-3 ">{{ split(c.home.offerTitle)[0] }}<span class="text-accent-ink">{{ split(c.home.offerTitle)[1] }}</span></h2>
        <p v-reveal class="mt-3 text-ink-muted">{{ c.home.offerText }}</p>
      </div>
      <ul class="no-scrollbar -mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        <li v-for="(car, i) in fleet" :key="car.slug" v-reveal="(i % 3) * 70" class="w-[82%] shrink-0 snap-start sm:w-auto"><OfferCard :car="car" /></li>
      </ul>
      <p class="mt-8 text-center text-[0.875rem] text-ink-muted">* <span v-html="rich(c.home.priceNote)" /></p>
      <p class="mt-5 text-center">
        <NuxtLink :to="lp('flota')" class="btn btn-light group">{{ c.home.allCars }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
      </p>
    </section>

    <!-- Price calculator -->
    <section id="kalkulator" class="wrap scroll-mt-[96px] pt-[var(--section)]">
      <div class="mx-auto max-w-[44rem] text-center">
        <p v-reveal class="eyebrow justify-center">{{ c.pricing.eyebrow }}</p>
        <h2 v-reveal class="mt-3 text-step-3 ">{{ split(c.pricing.title)[0] }}<span class="text-accent-ink">{{ split(c.pricing.title)[1] }}</span></h2>
        <p v-reveal class="mt-3 text-ink-muted">{{ c.pricing.text }}</p>
      </div>
      <PriceCalculator v-reveal="80" class="mt-10" />
    </section>

    <!-- Steps -->
    <section class="pt-[var(--section)]">
      <div ref="stepsEl" class="wrap">
        <div class="mx-auto max-w-[44rem] text-center">
          <p class="eyebrow justify-center">{{ c.nav.how }}</p>
          <h2 class="mt-3 text-step-3 ">{{ split(c.home.stepsTitle)[0] }}<span class="text-accent-ink">{{ split(c.home.stepsTitle)[1] }}</span></h2>
          <p class="mt-3 text-ink-muted">{{ c.home.stepsText }}</p>
        </div>
        <ol class="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4" :class="{ 'steps-hidden': stepsHidden }">
          <li class="steps-line pointer-events-none absolute left-[12%] right-[12%] top-[46px] hidden border-t-2 border-dashed border-accent/60 lg:block" aria-hidden="true" />
          <li v-for="(s, i) in c.home.steps" :key="s.title" class="step relative rounded-[var(--radius-m)] bg-surface p-6 shadow-[var(--shadow-1)] ring-1 ring-line/70" :style="{ '--i': i }">
            <div class="flex items-start justify-between">
              <span class="step-icon flex size-14 items-center justify-center rounded-[14px] bg-accent-soft text-accent-ink"><Icon :name="ic(s.icon)" class="size-7" /></span>
              <span class="flex size-8 items-center justify-center rounded-full bg-accent font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-on-accent tnum">{{ i + 1 }}</span>
            </div>
            <h3 class="mt-6 text-step-1 font-semibold">{{ s.title }}</h3>
            <p class="mt-2 text-[0.9375rem] text-ink-muted">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Why Takumi: graphite section, six reasons + car on a brass glow -->
    <section class="on-field relative mt-[var(--section)] overflow-hidden bg-field py-[var(--section)] text-on-field">
      <div class="pointer-events-none absolute -left-32 top-1/3 size-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_65%)]" aria-hidden="true" />
      <div ref="whyEl" class="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p class="eyebrow">Takumi</p>
          <h2 class="mt-3 text-step-3 ">{{ split(c.home.whyTitle)[0] }}<span class="text-accent">{{ split(c.home.whyTitle)[1] }}</span></h2>
          <p class="mt-3 max-w-[48ch] text-muted-on-field">{{ c.home.whyText }}</p>
          <ul class="mt-10 grid gap-3 sm:grid-cols-2">
            <li v-for="(w, i) in c.home.why" :key="w.title" v-reveal="(i % 2) * 70" class="group rounded-[var(--radius-m)] bg-field-2 p-5 ring-1 ring-line-on-field transition-[background-color,box-shadow] duration-[var(--dur-base)] hover:ring-accent/40">
              <span class="flex size-11 items-center justify-center rounded-[10px] bg-accent/15 text-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-110"><Icon :name="ic(w.icon)" class="size-6" /></span>
              <h3 class="mt-4 text-step-1 font-semibold">{{ w.title }}</h3>
              <p class="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-on-field">{{ w.text }}</p>
            </li>
          </ul>
        </div>
        <div class="relative lg:sticky lg:top-28">
          <div class="relative aspect-square rounded-[var(--radius-l)] bg-field-2 ring-1 ring-line-on-field">
            <div class="absolute inset-0 rounded-[var(--radius-l)] bg-[radial-gradient(circle_at_50%_60%,color-mix(in_srgb,var(--accent)_26%,transparent),transparent_62%)]" aria-hidden="true" />
            <div class="why-car absolute inset-x-[-4%] top-[26%]" :class="{ 'why-car-hidden': whyHidden }">
              <CarImage slug="vw-passat-variant" alt="" cutout sizes="(min-width: 1024px) 40vw, 90vw" />
            </div>
          </div>
          <div class="absolute bottom-[6%] right-0 flex items-center gap-3 rounded-[var(--radius-m)] bg-surface p-4 pr-5 text-ink shadow-[var(--shadow-2)] sm:right-[-4%]">
            <span class="flex size-11 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon name="whatsapp-logo" class="size-6" /></span>
            <span class="leading-tight"><span class="block font-semibold">{{ c.home.whyBadge }}</span><span class="text-[0.8125rem] text-ink-muted">{{ c.home.whyBadgeText }}</span></span>
          </div>
        </div>
      </div>
    </section>

    <!-- Brass band: what we offer, scrolling (in place of the reference's stats row — no invented numbers) -->
    <div class="band overflow-hidden bg-accent py-3.5 text-on-accent" aria-label="Takumi">
      <ul class="band-track flex w-max gap-10 whitespace-nowrap font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold uppercase tracking-[0.04em]">
        <template v-for="k in 2" :key="k">
          <li v-for="b in c.home.band" :key="`${k}-${b}`" class="flex items-center gap-10" :aria-hidden="k === 2 ? 'true' : undefined">
            {{ b }}<span class="size-1.5 rotate-45 bg-on-accent/70" aria-hidden="true" />
          </li>
        </template>
      </ul>
    </div>

    <!-- FAQ -->
    <section class="wrap pt-[var(--section)]">
      <div class="mx-auto max-w-[44rem] text-center">
        <p class="eyebrow justify-center">FAQ</p>
        <h2 class="mt-3 text-step-3 ">{{ split(c.home.faqTitle)[0] }}<span class="text-accent-ink">{{ split(c.home.faqTitle)[1] }}</span></h2>
        <p class="mt-3 text-ink-muted">{{ c.home.faqText }}</p>
      </div>
      <ul class="mx-auto mt-10 grid max-w-[52rem] gap-2.5">
        <li v-for="(f, i) in c.faq.items" :key="f.q" v-reveal="i * 40" class="rounded-[var(--radius-m)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70 transition-shadow duration-[var(--dur-base)]" :class="openFaq === i ? 'ring-accent/50' : ''">
          <h3>
            <button
              :id="`faq-q-${i}`" type="button" class="flex min-h-16 w-full items-center gap-4 px-5 text-left text-step-0 font-semibold"
              :aria-expanded="openFaq === i" :aria-controls="`faq-a-${i}`" @click="openFaq = openFaq === i ? null : i"
            >
              <span class="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-accent-soft text-accent-ink"><Icon name="plus" class="size-4 transition-transform duration-[var(--dur-base)]" :class="openFaq === i ? 'rotate-45' : ''" /></span>
              <span class="flex-1">{{ f.q }}</span>
              <Icon name="caret-down" class="size-5 text-ink-muted transition-transform duration-[var(--dur-base)]" :class="openFaq === i ? 'rotate-180' : ''" />
            </button>
          </h3>
          <div :id="`faq-a-${i}`" role="region" :aria-labelledby="`faq-q-${i}`" class="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="openFaq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="openFaq !== i">
            <div class="overflow-hidden"><p class="px-5 pb-5 pl-[4.25rem] text-ink-muted" v-html="rich(f.a)" /></div>
          </div>
        </li>
      </ul>
      <p class="mt-8 text-center">
        <span class="inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full bg-accent-soft px-5 py-2.5 text-[0.9375rem] max-sm:rounded-[var(--radius-m)]">{{ c.home.faqMore }} <a :href="waLink(c.search.hello)" class="relative font-semibold text-accent-ink underline underline-offset-4 after:absolute after:-inset-x-1 after:-inset-y-3 after:content-['']">{{ c.home.faqMoreLink }}</a></span>
      </p>
    </section>

    <!-- CTA over the road photo -->
    <section class="pt-[var(--section)]">
      <div class="on-photo relative isolate overflow-hidden bg-field py-[clamp(88px,11vw,160px)] text-center text-on-photo">
        <Scene name="road" alt="" wash="none" class="-z-10" />
        <div class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--wash)_55%,transparent),color-mix(in_srgb,var(--wash)_85%,transparent))]" aria-hidden="true" />
        <div class="wrap">
          <p v-reveal class="inline-flex items-center gap-2 rounded-full bg-on-photo/10 px-4 py-1.5 text-[0.8125rem] font-medium ring-1 ring-on-photo/15 backdrop-blur-md"><Icon name="clock" class="size-4 text-accent" />{{ c.home.ctaEyebrow }}</p>
          <h2 v-reveal="60" class="mx-auto mt-6 max-w-[16ch] text-step-4 ">{{ split(c.home.ctaTitle)[0] }}<span class="text-accent">{{ split(c.home.ctaTitle)[1] }}</span></h2>
          <p v-reveal="120" class="mx-auto mt-5 max-w-[52ch] text-on-photo/85">{{ c.home.ctaText }}</p>
          <div v-reveal="180" class="mt-9 flex flex-wrap justify-center gap-3 max-sm:[&>*]:w-full">
            <NuxtLink :to="lp('flota')" class="btn btn-accent group min-h-12 px-6 text-[1rem]"><Icon name="car" class="size-5" />{{ c.home.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
            <a :href="tel" class="btn min-h-12 bg-on-photo/10 px-6 text-[1rem] ring-1 ring-on-photo/25 backdrop-blur-md hover:bg-on-photo/20"><Icon name="phone" class="size-5 text-accent" />{{ c.home.call }}</a>
          </div>
          <ul v-reveal="240" class="mx-auto mt-12 grid max-w-[760px] gap-2 sm:grid-cols-3">
            <li v-for="ch in c.home.chips" :key="ch.title" class="flex items-center justify-center gap-2.5 rounded-[var(--radius-s)] bg-wash/45 px-4 py-3 text-[0.9375rem] ring-1 ring-on-photo/12 backdrop-blur-md">
              <Icon :name="ic(ch.icon)" class="size-5 text-accent" />{{ ch.title }}
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero entrance: staggered rise on first load; slow push-in on the clip */
@media (prefers-reduced-motion: no-preference) {
  .hero-in { animation: hero-rise 900ms var(--ease-out) both; animation-delay: var(--d, 0ms); }
  /* Ken Burns: slow drift + zoom on the still photo, back and forth */
  /* no backdrop-blur on anything over the hero: re-blurring the moving photo every frame made it stutter */
  .hero-media { animation: ken-burns 9s ease-in-out infinite alternate; transform-origin: 70% 62%; will-change: transform; }
  .band-track { animation: band 38s linear infinite; }
  .band:hover .band-track { animation-play-state: paused; }
  .steps-hidden .step { opacity: 0; transform: translateY(18px); }
  .steps-hidden .steps-line { transform: scaleX(0); }
  .step { transition: opacity 600ms var(--ease-out), transform 600ms var(--ease-out); transition-delay: calc(var(--i) * 110ms + 150ms); }
  .steps-line { transform-origin: left; transition: transform 1100ms var(--ease-in-out); }
  .step:hover .step-icon { transform: translateY(-3px) rotate(-4deg); }
  .step-icon { transition: transform var(--dur-base) var(--ease-out); }
  .why-car { transition: transform 1200ms var(--ease-out), opacity 900ms var(--ease-out); }
  .why-car-hidden { transform: translateX(28%); opacity: 0; }
}
@keyframes hero-rise { from { opacity: 0; transform: translateY(22px); } }
/* zooms toward the car and drifts the way it drives (right and down); the zoom always covers the drift */
@keyframes ken-burns { from { transform: scale(1.02) translate3d(0, 0, 0); } to { transform: scale(1.1) translate3d(1.6%, 0.9%, 0); } }
@keyframes band { to { transform: translateX(-50%); } }
</style>
