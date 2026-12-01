<script setup lang="ts">
import { fleet, classes, type CarClass } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

// v3 home. Section list follows the client's reference (rentacar-belgrade.com); every section's layout,
// palette, type, icons and motion are our own: booking bar in the hero, class tabs, editorial steps,
// card-less reasons, two-column FAQ, split contact CTA.
const { c, lang, lp, waLink, contact, rich } = useSite()
usePageSeo({ title: c.value.meta.title, description: c.value.meta.description })
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const viber = computed(() => `viber://chat?number=%2B${contact.whatsapp}`)
const ic = (n: string) => n as IconName

const klass = ref<CarClass | ''>('')
const shown = computed(() => klass.value ? fleet.filter(f => f.class === klass.value) : fleet)
const tabs = computed(() => [{ id: '' as const, label: c.value.home.allClasses }, ...classes.map(k => ({ id: k.id, label: k[lang.value] }))])

const { el: stepsEl, hidden: stepsHidden } = useSeen()
const { el: whyEl, hidden: whyHidden } = useSeen('0px 0px -20% 0px')
const openFaq = ref<number | null>(0)

const contacts = computed(() => [
  { href: waLink(c.value.search.hello), icon: 'whatsapp-logo' as const, label: c.value.home.float.whatsapp, value: 'WhatsApp', tbd: false },
  { href: viber.value, icon: 'chat-circle-dots' as const, label: c.value.home.float.viber, value: 'Viber', tbd: false },
  { href: tel.value, icon: 'phone' as const, label: c.value.home.float.call, value: contact.phone, tbd: true },
])
</script>

<template>
  <div>
    <!-- Hero: driving clip, copy bottom-left, booking bar docked under it -->
    <section class="on-photo relative isolate flex min-h-[max(680px,min(100svh,980px))] items-end overflow-hidden bg-field text-on-photo">
      <div class="hero-media absolute inset-0 -z-10">
        <Scene name="drive" video="hero" wash="none" eager position="60% 50%" />
      </div>
      <div class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--wash)_88%,transparent)_0%,color-mix(in_srgb,var(--wash)_55%,transparent)_50%,color-mix(in_srgb,var(--wash)_15%,transparent)_100%)] max-md:bg-[linear-gradient(0deg,color-mix(in_srgb,var(--wash)_94%,transparent)_0%,color-mix(in_srgb,var(--wash)_62%,transparent)_55%,color-mix(in_srgb,var(--wash)_35%,transparent)_100%)]" aria-hidden="true" />
      <div class="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(0deg,color-mix(in_srgb,var(--wash)_70%,transparent),transparent)]" aria-hidden="true" />
      <div class="wrap w-full pb-8 pt-36 sm:pb-12">
        <p class="hero-in eyebrow" style="--d: 80ms">{{ c.home.eyebrow }}</p>
        <h1 class="hero-in mt-5 text-step-5 uppercase leading-[0.95]" style="--d: 160ms">{{ c.home.title }}<span class="block text-accent">{{ c.home.titleAccent }}</span></h1>
        <div class="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <p class="hero-in max-w-[50ch] text-step-0 text-on-photo/85" style="--d: 260ms">{{ c.home.text }}</p>
          <ul class="hero-in flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-medium" style="--d: 340ms">
            <li v-for="f in c.home.facts" :key="f" class="inline-flex items-center gap-2"><Icon name="check-circle" class="size-5 text-accent" />{{ f }}</li>
          </ul>
        </div>
        <HeroBooking class="hero-in mt-10" style="--d: 460ms" />
        <p class="hero-in mt-3 flex flex-wrap gap-x-6 text-[0.9375rem]" style="--d: 560ms">
          <NuxtLink :to="lp('flota')" class="group inline-flex min-h-11 items-center gap-2 font-semibold text-on-photo hover:text-accent">{{ c.home.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
          <a :href="tel" class="inline-flex min-h-11 items-center gap-2 text-on-photo/80 hover:text-on-photo"><Icon name="phone" class="size-5 text-accent" />{{ c.home.call }}</a>
        </p>
      </div>
    </section>

    <!-- Brass band: what we offer, scrolling -->
    <div class="band overflow-hidden bg-accent py-3.5 text-on-accent" aria-label="Takumi">
      <ul class="band-track flex w-max gap-10 whitespace-nowrap font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold uppercase tracking-[0.04em]">
        <template v-for="k in 2" :key="k">
          <li v-for="b in c.home.band" :key="`${k}-${b}`" class="flex items-center gap-10" :aria-hidden="k === 2 ? 'true' : undefined">
            {{ b }}<span class="size-1.5 rotate-45 bg-on-accent/70" aria-hidden="true" />
          </li>
        </template>
      </ul>
    </div>

    <!-- Fleet with class tabs -->
    <section class="wrap pt-[var(--section)]">
      <div class="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p v-reveal class="eyebrow">{{ c.nav.fleet }}</p>
          <h2 v-reveal class="mt-3 text-step-3 uppercase">{{ c.home.offerTitle }}</h2>
          <p v-reveal class="mt-3 max-w-[52ch] text-ink-muted">{{ c.home.offerText }}</p>
        </div>
        <div class="no-scrollbar -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0">
          <div class="inline-flex gap-1 rounded-[var(--radius-s)] bg-surface p-1 ring-1 ring-line" role="group" :aria-label="c.search.class">
            <button
              v-for="t in tabs" :key="t.id"
              type="button" class="min-h-10 whitespace-nowrap rounded-[8px] px-4 text-[0.9375rem] font-medium transition-colors duration-[var(--dur-fast)]"
              :class="klass === t.id ? 'bg-ink text-ground' : 'text-ink-muted hover:bg-ground hover:text-ink'"
              :aria-pressed="klass === t.id" @click="klass = t.id"
            >
              {{ t.label }}
            </button>
          </div>
        </div>
      </div>
      <TransitionGroup tag="ul" name="card" class="no-scrollbar relative -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="car in shown" :key="car.slug" class="w-[82%] shrink-0 snap-start sm:w-auto"><OfferCard :car="car" /></li>
      </TransitionGroup>
      <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p class="text-[0.875rem] text-ink-muted">* <span v-html="rich(c.home.priceNote)" /></p>
        <NuxtLink :to="lp('flota')" class="btn btn-dark group">{{ c.home.allCars }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
      </div>
    </section>

    <!-- Price calculator -->
    <section id="kalkulator" class="wrap scroll-mt-[96px] pt-[var(--section)]">
      <div class="max-w-[44rem]">
        <p v-reveal class="eyebrow">{{ c.pricing.eyebrow }}</p>
        <h2 v-reveal class="mt-3 text-step-3 uppercase">{{ c.pricing.title }}</h2>
        <p v-reveal class="mt-3 text-ink-muted">{{ c.pricing.text }}</p>
      </div>
      <PriceCalculator v-reveal="80" class="mt-10" />
    </section>

    <!-- Steps: photo + numbered list (editorial, not a row of cards) -->
    <section class="overflow-x-clip pt-[var(--section)]">
      <div ref="stepsEl" class="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20" :class="{ 'steps-hidden': stepsHidden }">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <p class="eyebrow">{{ c.nav.how }}</p>
          <h2 class="mt-3 text-step-3 uppercase">{{ c.home.stepsTitle }}</h2>
          <p class="mt-3 max-w-[40ch] text-ink-muted">{{ c.home.stepsText }}</p>
          <figure class="steps-photo relative mt-8 aspect-[4/3] overflow-hidden rounded-[var(--radius-l)] bg-field">
            <Scene name="airport" alt="" wash="none" />
            <figcaption class="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[var(--radius-s)] bg-surface px-3 py-2 text-[0.875rem] font-semibold text-ink shadow-[var(--shadow-2)]">
              <Icon name="airplane-landing" class="size-5 text-accent-ink" />{{ c.home.stepsPhoto }}
            </figcaption>
          </figure>
        </div>
        <ol class="relative">
          <li class="steps-line pointer-events-none absolute bottom-12 left-[27px] top-12 w-[2px] bg-accent/50" aria-hidden="true" />
          <li v-for="(s, i) in c.home.steps" :key="s.title" class="step relative grid grid-cols-[56px_1fr] gap-x-6 border-b border-line py-8 last:border-0" :style="{ '--i': i }">
            <span class="relative z-10 flex size-14 items-center justify-center rounded-full bg-ink font-[family-name:var(--font-display)] text-step-1 font-bold text-accent ring-[6px] ring-ground">{{ i + 1 }}</span>
            <div class="pt-1">
              <h3 class="flex items-center gap-2.5 text-step-2 font-semibold uppercase"><Icon :name="ic(s.icon)" class="size-7 text-accent-ink" />{{ s.title }}</h3>
              <p class="mt-2 max-w-[48ch] text-ink-muted">{{ s.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Why Takumi: graphite; car on a brass glow left, reasons as a ruled list right -->
    <section class="on-field relative mt-[var(--section)] overflow-hidden bg-field py-[var(--section)] text-on-field">
      <div class="pointer-events-none absolute -right-40 top-10 size-[560px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_65%)]" aria-hidden="true" />
      <div ref="whyEl" class="wrap relative">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p class="eyebrow">Takumi</p>
            <h2 class="mt-3 text-step-4 uppercase">{{ c.home.whyTitle }}</h2>
          </div>
          <p class="max-w-[46ch] text-step-1 text-muted-on-field lg:justify-self-end">{{ c.home.whyText }}</p>
        </div>
        <div class="mt-14 grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div class="relative">
            <div class="relative aspect-[5/4] rounded-[var(--radius-l)] bg-field-2 ring-1 ring-line-on-field">
              <div class="absolute inset-0 rounded-[var(--radius-l)] bg-[radial-gradient(ellipse_at_50%_80%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_60%)]" aria-hidden="true" />
              <div class="why-car absolute inset-x-[2%] bottom-[14%]" :class="{ 'why-car-hidden': whyHidden }">
                <CarImage slug="vw-passat-variant" alt="" sizes="(min-width: 1024px) 40vw, 90vw" />
              </div>
            </div>
            <div class="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-[var(--radius-m)] bg-accent p-3.5 pr-5 text-on-accent shadow-[var(--shadow-2)] sm:right-auto">
              <Icon name="seal-check" class="size-7 shrink-0" />
              <span class="leading-tight"><span class="block font-semibold">{{ c.home.whyBadge }}</span><span class="text-[0.8125rem] opacity-80">{{ c.home.whyBadgeText }}</span></span>
            </div>
          </div>
          <div>
            <h3 class="text-[0.8125rem] font-semibold uppercase tracking-[var(--tracking-caps)] text-muted-on-field">{{ c.home.whyListTitle }}</h3>
            <ul class="mt-4 grid sm:grid-cols-2 sm:gap-x-10">
              <li v-for="(w, i) in c.home.why" :key="w.title" v-reveal="(i % 2) * 70" class="group flex gap-4 border-t border-line-on-field py-5">
                <Icon :name="ic(w.icon)" class="size-7 shrink-0 text-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:scale-110" />
                <div>
                  <h4 class="text-step-1 font-semibold">{{ w.title }}</h4>
                  <p class="mt-1 text-[0.9375rem] leading-relaxed text-muted-on-field">{{ w.text }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ: heading + contact aside left, ruled accordion right -->
    <section class="wrap grid gap-12 pt-[var(--section)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <p v-reveal class="eyebrow">FAQ</p>
        <h2 v-reveal class="mt-3 text-step-3 uppercase">{{ c.home.faqTitle }}</h2>
        <p v-reveal class="mt-3 max-w-[40ch] text-ink-muted">{{ c.home.faqText }}</p>
        <div v-reveal="80" class="on-field mt-8 rounded-[var(--radius-l)] bg-field p-6 text-on-field">
          <p class="font-[family-name:var(--font-display)] text-step-2 font-semibold uppercase">{{ c.home.faqAsideTitle }}</p>
          <p class="mt-2 text-[0.9375rem] text-muted-on-field">{{ c.home.faqAsideText }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <a :href="waLink(c.search.hello)" class="btn btn-accent"><Icon name="whatsapp-logo" class="size-5" />WhatsApp</a>
            <a :href="tel" class="btn bg-on-field/10 text-on-field hover:bg-on-field/20"><Icon name="phone" class="size-5 text-accent" />{{ c.home.call }}</a>
          </div>
        </div>
      </div>
      <ul class="border-t border-line">
        <li v-for="(f, i) in c.faq.items" :key="f.q" class="border-b border-line">
          <h3>
            <button
              :id="`faq-q-${i}`" type="button" class="group flex min-h-[4.5rem] w-full items-center gap-5 py-4 text-left text-step-1 font-semibold"
              :aria-expanded="openFaq === i" :aria-controls="`faq-a-${i}`" @click="openFaq = openFaq === i ? null : i"
            >
              <span class="tnum w-7 shrink-0 font-[family-name:var(--font-display)] text-[0.9375rem] text-accent-ink">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="flex-1 transition-colors duration-[var(--dur-fast)] group-hover:text-accent-ink">{{ f.q }}</span>
              <span class="flex size-9 shrink-0 items-center justify-center rounded-full ring-1 ring-line transition-[transform,background-color] duration-[var(--dur-base)]" :class="openFaq === i ? 'rotate-45 bg-accent ring-accent' : ''"><Icon name="plus" class="size-4" /></span>
            </button>
          </h3>
          <div :id="`faq-a-${i}`" role="region" :aria-labelledby="`faq-q-${i}`" class="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="openFaq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="openFaq !== i">
            <div class="overflow-hidden"><p class="max-w-[60ch] pb-6 pl-12 text-ink-muted" v-html="rich(f.a)" /></div>
          </div>
        </li>
      </ul>
    </section>

    <!-- CTA: road photo, title left, contact options right -->
    <section class="pt-[var(--section)]">
      <div class="on-photo relative isolate overflow-hidden bg-field py-[clamp(80px,9vw,136px)] text-on-photo">
        <Scene name="road" alt="" wash="none" class="-z-10" />
        <div class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--wash)_90%,transparent),color-mix(in_srgb,var(--wash)_55%,transparent))]" aria-hidden="true" />
        <div class="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p v-reveal class="eyebrow">{{ c.home.ctaEyebrow }}</p>
            <h2 v-reveal="60" class="mt-4 max-w-[14ch] text-step-4 uppercase">{{ c.home.ctaTitle }}</h2>
            <p v-reveal="120" class="mt-5 max-w-[48ch] text-on-photo/85">{{ c.home.ctaText }}</p>
            <NuxtLink v-reveal="180" :to="lp('flota')" class="btn btn-accent group mt-8 min-h-12 px-6 text-[1rem]"><Icon name="car" class="size-5" />{{ c.home.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
          </div>
          <div v-reveal="120" class="rounded-[var(--radius-l)] bg-wash/55 p-2 ring-1 ring-on-photo/15 backdrop-blur-md">
            <p class="px-4 pb-2 pt-3 text-[0.8125rem] font-semibold uppercase tracking-[var(--tracking-caps)] text-on-photo/70">{{ c.home.ctaPick }}</p>
            <a v-for="it in contacts" :key="it.icon" :href="it.href" class="group flex min-h-[4.5rem] items-center gap-4 rounded-[var(--radius-m)] px-4 transition-colors duration-[var(--dur-fast)] hover:bg-on-photo/10">
              <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-110"><Icon :name="it.icon" class="size-6" /></span>
              <span class="flex-1 leading-tight"><span class="block text-[0.8125rem] text-on-photo/70">{{ it.label }}</span><span class="text-step-1 font-semibold" :class="it.tbd ? 'tnum tbd' : ''" :data-tbd="it.tbd ? c.tbd : undefined">{{ it.value }}</span></span>
              <Icon name="arrow-up-right" class="size-5 text-on-photo/60 transition-transform duration-[var(--dur-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .hero-in { animation: hero-rise 900ms var(--ease-out) both; animation-delay: var(--d, 0ms); }
  .hero-media { animation: push-in 14s var(--ease-out) both; }
  .band-track { animation: band 38s linear infinite; }
  .band:hover .band-track { animation-play-state: paused; }

  .steps-hidden .step { opacity: 0; transform: translateX(24px); }
  .steps-hidden .steps-line { transform: scaleY(0); }
  .steps-hidden .steps-photo { clip-path: inset(0 0 100% 0 round var(--radius-l)); }
  .step { transition: opacity 600ms var(--ease-out), transform 600ms var(--ease-out); transition-delay: calc(var(--i) * 120ms + 200ms); }
  .steps-line { transform-origin: top; transition: transform 1200ms var(--ease-in-out) 200ms; }
  .steps-photo { clip-path: inset(0 0 0 0 round var(--radius-l)); transition: clip-path 1000ms var(--ease-out); }

  .why-car { transition: transform 1200ms var(--ease-out), opacity 900ms var(--ease-out); }
  .why-car-hidden { transform: translateX(-30%); opacity: 0; }

  .card-enter-active, .card-leave-active { transition: opacity 280ms var(--ease-out), transform 280ms var(--ease-out); }
  .card-enter-from, .card-leave-to { opacity: 0; transform: translateY(12px) scale(.98); }
  .card-leave-active { position: absolute; visibility: hidden; }
  .card-move { transition: transform 360ms var(--ease-out); }
}
@keyframes hero-rise { from { opacity: 0; transform: translateY(22px); } }
@keyframes push-in { from { transform: scale(1.08); } to { transform: scale(1); } }
@keyframes band { to { transform: translateX(-50%); } }
</style>
