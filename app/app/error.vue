<script setup lang="ts">
import type { NuxtError } from '#app'

// 404 and other errors inside the normal layout (header + footer), in the visitor's language.
const props = defineProps<{ error: NuxtError }>()
const { c, lp, lang } = useSite()
const is404 = computed(() => props.error.statusCode === 404)
const copy = computed(() => is404.value
  ? { title: c.value.error.title404, text: c.value.error.text404 }
  : { title: c.value.error.title, text: c.value.error.text })

// app.vue (title template, <html lang>) does not wrap the error page, so set both here.
useHead({
  title: () => `${copy.value.title} · Takumi Rent a Car`,
  htmlAttrs: { lang: () => (lang.value === 'en' ? 'en' : 'sr-Latn-RS') },
  meta: [{ name: 'robots', content: 'noindex, follow' }],
})

const links = computed(() => [
  { to: lp('flota'), label: c.value.nav.fleet, sub: c.value.error.fleet },
  { to: lp('kako-funkcionise'), label: c.value.nav.how, sub: c.value.error.how },
  { to: lp('uslovi-i-cene'), label: c.value.nav.terms, sub: c.value.error.terms },
  { to: lp('kontakt'), label: c.value.nav.contact, sub: c.value.error.contact },
])
const home = () => clearError({ redirect: lp('index') })
</script>

<template>
  <NuxtLayout>
    <div class="wrap pt-[clamp(16px,3vw,32px)]">
      <section class="grid overflow-hidden rounded-[var(--radius-l)] bg-surface md:grid-cols-12 md:items-center">
        <div class="p-[clamp(24px,4.5vw,56px)] md:col-span-7">
          <p class="label-caps tnum">{{ c.error.code }} {{ props.error.statusCode }}</p>
          <h1 class="mt-3 max-w-[16ch] text-step-4">{{ copy.title }}</h1>
          <p class="mt-4 max-w-[44ch] text-ink-muted">{{ copy.text }}</p>
          <button type="button" class="btn btn-dark mt-8" @click="home">{{ c.error.home }} →</button>
        </div>
        <CarImage slug="toyota-corolla-sedan" alt="" eager sizes="(min-width: 768px) 40vw, 90vw" class="-mt-4 mb-4 px-[10%] md:col-span-5 md:my-8 md:mr-6 md:px-0" />
      </section>

      <nav :aria-label="c.error.links" class="mt-[clamp(40px,6vw,72px)]">
        <h2 class="text-step-2">{{ c.error.links }}</h2>
        <ul class="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          <li v-for="l in links" :key="l.to" class="border-b border-line">
            <NuxtLink :to="l.to" class="group flex min-h-16 items-center justify-between gap-4 py-3">
              <span>
                <span class="block font-medium">{{ l.label }}</span>
                <span class="block text-[0.875rem] text-ink-muted">{{ l.sub }}</span>
              </span>
              <span class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" aria-hidden="true">
                <svg viewBox="0 0 16 16" class="size-3.5" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </NuxtLayout>
</template>
