<script setup lang="ts">
import type { Car } from '~/data/fleet'
// Car card (reference: class tag, photo, name, price per day, spec chips, full-width button).
// Hover: card lifts, the car rolls a few px forward, the button turns brass.
const props = defineProps<{ car: Car }>()
const { c, lp, lang, className, eur } = useSite()
const to = computed(() => lp({ name: 'flota-slug', params: { slug: props.car.slug } }))
const name = computed(() => `${props.car.brand} ${props.car.model}`)
const specs = computed(() => [
  { icon: 'gear-six' as const, v: props.car.transmission[lang.value] },
  { icon: 'gas-pump' as const, v: props.car.fuel[lang.value] },
  { icon: 'users' as const, v: String(props.car.seats) },
])
</script>

<template>
  <article class="offer group relative flex h-full flex-col rounded-[var(--radius-m)] bg-surface p-3 shadow-[var(--shadow-1)] ring-1 ring-line/70 transition-[translate,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-2)]">
    <div class="relative overflow-hidden rounded-[calc(var(--radius-m)-6px)] bg-[radial-gradient(120%_80%_at_50%_100%,var(--accent-soft),var(--ground)_70%)]">
      <div class="flex items-center justify-between p-3">
        <span class="rounded-full bg-surface/90 px-2.5 py-1 text-[0.75rem] font-semibold">{{ className(car.class) }}</span>
        <span class="tnum text-[0.8125rem] font-medium text-ink-muted">{{ car.year }}</span>
      </div>
      <div class="px-3 pb-4 pt-1">
        <CarImage :slug="car.slug" :alt="name" sizes="(min-width: 1280px) 300px, (min-width: 768px) 45vw, 90vw" class="car transition-[translate,scale] duration-[600ms] ease-[var(--ease-out)]" />
      </div>
    </div>
    <div class="flex flex-1 flex-col px-2 pb-1 pt-4">
      <div class="flex items-baseline justify-between gap-3">
        <h3 class="text-step-1 font-semibold leading-tight">
          <NuxtLink :to="to" class="after:absolute after:inset-0 after:rounded-[var(--radius-m)] after:content-[''] focus-visible:outline-none">{{ name }}</NuxtLink>
        </h3>
      </div>
      <p v-if="car.priceFrom" class="mt-1.5 flex min-h-8 items-baseline gap-1.5">
        <span class="text-[0.8125rem] text-ink-muted">{{ c.home.from }}</span>
        <span class="tnum font-[family-name:var(--font-display)] text-[1.75rem] font-bold leading-none text-accent-ink">{{ eur(car.priceFrom) }}</span>
        <span class="text-[0.8125rem] text-ink-muted">{{ c.home.perDay }}</span>
        <span class="ml-auto rounded-full bg-ground px-2 py-0.5 text-[0.6875rem] font-medium text-ink-muted">{{ c.pricing.fromNote }}</span>
      </p>
      <p v-else class="mt-1.5 flex min-h-8 items-baseline gap-1.5">
        <span class="font-[family-name:var(--font-display)] text-[1.5rem] font-bold leading-[1.17] text-accent-ink">{{ c.pricing.onRequestShort }}</span>
      </p>
      <ul class="mb-4 mt-4 flex flex-wrap gap-1.5 text-[0.8125rem]">
        <li v-for="s in specs" :key="s.icon" class="flex items-center gap-1.5 rounded-[8px] bg-ground px-2 py-1.5">
          <Icon :name="s.icon" class="size-4 text-accent-ink" /><span class="capitalize">{{ s.v }}</span>
        </li>
      </ul>
      <span class="btn btn-dark mt-auto w-full transition-[background-color,color] group-hover:bg-accent group-hover:text-on-accent" aria-hidden="true">
        {{ c.home.cardCta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
      </span>
    </div>
  </article>
</template>

<style scoped>
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .offer:hover :deep(.car) { translate: -10px 0; scale: 1.04; }
}
.offer:has(a:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
</style>
