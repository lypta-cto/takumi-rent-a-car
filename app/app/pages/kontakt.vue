<script setup lang="ts">
import type { IconName } from '~/utils/icons'

definePageMeta({ i18n: { paths: { en: '/contact' } } })
const { c, lang, waLink, contact } = useSite()
usePageSeo({ title: c.value.contact.title, description: c.value.contact.text })

const cards = computed<{ k: string, v: string, sub: string, href: string, i: IconName, dark: boolean }[]>(() => [
  { k: c.value.contact.whatsapp, v: contact.phone, sub: c.value.contact.bothApps, href: waLink(c.value.search.hello), i: 'whatsapp-logo', dark: true },
  { k: c.value.contact.phone, v: contact.phone2, sub: c.value.contact.bothApps, href: `tel:${contact.phone2.replace(/\s/g, '')}`, i: 'phone', dark: false },
  { k: c.value.contact.email, v: contact.email, sub: c.value.contact.emailText, href: `mailto:${contact.email}`, i: 'envelope-simple', dark: false },
])
</script>

<template>
  <div class="pb-[clamp(64px,8vw,112px)]">
    <PageHero :eyebrow="c.contact.eyebrow" :title="c.contact.title" :text="c.contact.text" :crumb="c.nav.contact" />

    <div class="wrap pt-[clamp(32px,5vw,56px)]">
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(k, i) in cards" :key="k.k" v-reveal="i * 70" :class="k.dark ? 'sm:col-span-2 lg:col-span-1' : ''">
          <a
            :href="k.href" :target="k.href.startsWith('http') ? '_blank' : undefined" :rel="k.href.startsWith('http') ? 'noopener' : undefined"
            class="group relative isolate flex h-full flex-col overflow-hidden rounded-[var(--radius-m)] p-5 transition-[translate,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-1 sm:p-6"
            :class="k.dark ? 'on-field bg-field text-on-field hover:shadow-[var(--shadow-2)]' : 'bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70 hover:shadow-[var(--shadow-2)]'"
          >
            <div v-if="k.dark" class="pointer-events-none absolute -right-20 -top-24 -z-10 size-[300px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_65%)]" aria-hidden="true" />
            <div class="flex items-start justify-between gap-4">
              <span class="flex size-12 items-center justify-center rounded-[12px]" :class="k.dark ? 'bg-accent/15 text-accent' : 'bg-accent-soft text-accent-ink'"><Icon :name="k.i" class="size-6" /></span>
              <span class="flex size-10 items-center justify-center rounded-full transition-[background-color,color] duration-[var(--dur-fast)]" :class="k.dark ? 'bg-accent text-on-accent' : 'bg-ground text-ink group-hover:bg-accent group-hover:text-on-accent'" aria-hidden="true">
                <Icon :name="k.href.startsWith('http') ? 'arrow-up-right' : 'arrow-right'" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-0.5" />
              </span>
            </div>
            <span class="mt-8 block text-[0.8125rem] font-semibold uppercase tracking-[var(--tracking-caps)]" :class="k.dark ? 'text-accent' : 'text-accent-ink'">{{ k.k }}</span>
            <span class="mt-1 block whitespace-nowrap font-[family-name:var(--font-display)] text-step-1 font-bold leading-tight tnum min-[380px]:text-step-2"><span :class="k.i === 'envelope-simple' ? 'tbd' : ''" :data-tbd="k.i === 'envelope-simple' ? c.tbd : undefined">{{ k.v }}</span></span>
            <span class="mt-1.5 block text-[0.875rem]" :class="k.dark ? 'text-muted-on-field' : 'text-ink-muted'">{{ k.sub }}</span>
          </a>
        </li>
      </ul>

      <div class="mt-4 grid gap-4 lg:grid-cols-12">
        <section id="upit" class="scroll-mt-[96px] rounded-[var(--radius-l)] bg-surface p-[clamp(20px,4vw,48px)] shadow-[var(--shadow-1)] ring-1 ring-line/70 lg:order-last lg:col-span-7">
          <p class="eyebrow">{{ c.nav.enquire }}</p>
          <h2 class="mt-3 text-step-3 ">{{ c.contact.formTitle }}</h2>
          <p class="mt-3 max-w-[52ch] text-ink-muted">{{ c.contact.formText }}</p>
          <InquiryForm class="mt-8" />
        </section>

        <div class="flex flex-col gap-4 md:grid md:grid-cols-2 lg:col-span-5 lg:flex">
          <section class="on-photo relative isolate flex min-h-[380px] flex-1 items-end overflow-hidden rounded-[var(--radius-l)] bg-field text-on-photo">
            <Scene name="airport" alt="" position="60% 80%" wash="none" class="-z-10" />
            <div class="absolute inset-0 -z-10 bg-[linear-gradient(0deg,color-mix(in_srgb,var(--wash)_92%,transparent)_0%,color-mix(in_srgb,var(--wash)_60%,transparent)_55%,color-mix(in_srgb,var(--wash)_10%,transparent)_100%)]" aria-hidden="true" />
            <div class="relative w-full p-6 sm:p-7">
              <span class="flex size-11 items-center justify-center rounded-[10px] bg-accent/20 text-accent backdrop-blur-md"><Icon name="airplane-landing" class="size-6" /></span>
              <h2 class="mt-4 text-step-2 font-semibold  leading-tight">{{ c.contact.airport }}</h2>
              <ul class="mt-4 grid gap-2 border-t border-on-photo/20 pt-4 text-[0.9375rem]">
                <li v-for="a in c.contact.airportItems" :key="a" class="flex items-start gap-2.5">
                  <Icon name="check-circle" class="mt-0.5 size-5 shrink-0 text-accent" />
                  <Rich :text="a" />
                </li>
              </ul>
            </div>
          </section>

          <section class="rounded-[var(--radius-l)] bg-surface p-6 shadow-[var(--shadow-1)] ring-1 ring-line/70 sm:p-7">
            <h2 class="text-step-1 font-semibold">{{ c.contact.officeTitle }}</h2>
            <dl class="mt-4 grid gap-2.5 text-[0.9375rem]">
              <div class="flex items-center gap-3 rounded-[var(--radius-s)] bg-ground p-3">
                <dt class="contents"><span class="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon name="map-pin" class="size-5" /></span><span class="sr-only">{{ c.contact.office }}</span></dt>
                <dd><span class="block text-[0.75rem] text-ink-muted" aria-hidden="true">{{ c.contact.office }}</span><span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span></dd>
              </div>
              <div class="flex items-center gap-3 rounded-[var(--radius-s)] bg-ground p-3">
                <dt class="contents"><span class="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon name="clock" class="size-5" /></span><span class="sr-only">{{ c.contact.hours }}</span></dt>
                <dd class="tnum"><span class="block text-[0.75rem] text-ink-muted" aria-hidden="true">{{ c.contact.hours }}</span><span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span></dd>
              </div>
            </dl>
            <a :href="contact.mapUrl" target="_blank" rel="noopener" class="btn btn-light mt-5"><Icon name="map-pin" class="size-5 text-accent-ink" />{{ c.contact.map }}<Icon name="arrow-up-right" class="size-4" /></a>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
