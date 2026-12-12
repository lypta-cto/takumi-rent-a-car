<script setup lang="ts">
import type { NuxtError } from '#app'
import type { IconName } from '~/utils/icons'

// 404 and other errors inside the normal layout (header + footer), in the visitor's language.
const props = defineProps<{ error: NuxtError }>()
const { c, lp, lang } = useSite()
const is404 = computed(() => props.error.statusCode === 404)
const copy = computed(() => is404.value
  ? { title: c.value.error.title404, text: c.value.error.text404 }
  : { title: c.value.error.title, text: c.value.error.text })

// app.vue (title template, <html lang>) does not wrap the error page, so set both here.
useHead({
  title: () => `${copy.value.title.replace(/\.$/, '')} · Takumi Rent a Car`,
  htmlAttrs: { lang: () => (lang.value === 'en' ? 'en' : 'sr-Latn-RS') },
  meta: [{ name: 'robots', content: 'noindex, follow' }],
})

const links = computed<{ to: string, label: string, sub: string, icon: IconName }[]>(() => [
  { to: lp('flota'), label: c.value.nav.fleet, sub: c.value.error.fleet, icon: 'car' },
  { to: lp('kako-funkcionise'), label: c.value.nav.how, sub: c.value.error.how, icon: 'clipboard-text' },
  { to: lp('uslovi-i-cene'), label: c.value.nav.terms, sub: c.value.error.terms, icon: 'currency-eur' },
  { to: lp('kontakt'), label: c.value.nav.contact, sub: c.value.error.contact, icon: 'chat-circle-dots' },
])
const home = () => clearError({ redirect: lp('index') })
</script>

<template>
  <NuxtLayout>
    <section class="on-field relative isolate overflow-hidden bg-field text-on-field">
      <div class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-line-on-field" aria-hidden="true" />
      <div class="wrap grid items-center gap-8 py-[clamp(40px,6vw,88px)] md:grid-cols-12">
        <div class="md:col-span-6">
          <p class="eyebrow tnum">{{ c.error.code }} {{ props.error.statusCode }}</p>
          <h1 class="mt-3 max-w-[16ch] text-step-4  leading-[0.98]">{{ copy.title }}</h1>
          <p class="mt-4 max-w-[44ch] text-muted-on-field">{{ copy.text }}</p>
          <button type="button" class="btn btn-accent group mt-8 min-h-12 px-6" @click="home">{{ c.error.home }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></button>
        </div>
        <div class="relative md:col-span-6">
          <div class="absolute inset-[-8%] rounded-full bg-[radial-gradient(circle_at_50%_58%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_62%)]" aria-hidden="true" />
          <CarImage slug="toyota-corolla" alt="" cutout eager sizes="(min-width: 768px) 45vw, 90vw" class="relative" />
        </div>
      </div>
    </section>

    <div class="wrap pt-[clamp(40px,6vw,72px)] pb-[clamp(64px,8vw,112px)]">
      <nav :aria-label="c.error.links">
        <h2 class="text-step-2 font-semibold ">{{ c.error.links }}</h2>
        <ul class="mt-5 grid gap-3 sm:grid-cols-2">
          <li v-for="l in links" :key="l.to">
            <NuxtLink :to="l.to" class="group flex min-h-16 items-center gap-4 rounded-[var(--radius-m)] bg-surface p-4 shadow-[var(--shadow-1)] ring-1 ring-line/70 transition-[translate,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)]">
              <span class="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon :name="l.icon" class="size-6" /></span>
              <span class="flex-1">
                <span class="block font-semibold">{{ l.label }}</span>
                <span class="block text-[0.875rem] text-ink-muted">{{ l.sub }}</span>
              </span>
              <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-ground transition-[background-color,color] duration-[var(--dur-fast)] group-hover:bg-accent group-hover:text-on-accent" aria-hidden="true">
                <Icon name="arrow-right" class="size-4" />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </NuxtLayout>
</template>
