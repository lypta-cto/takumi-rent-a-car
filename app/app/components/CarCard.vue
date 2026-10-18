<script setup lang="ts">
import type { Car } from '~/data/fleet'

const props = withDefaults(defineProps<{ car: Car, level?: 'h2' | 'h3' }>(), { level: 'h3' })
const { c, lp, lang, className, eur } = useSite()
const name = computed(() => `${props.car.brand} ${props.car.model}`)
</script>

<template>
  <NuxtLink
    :to="lp({ name: 'flota-slug', params: { slug: props.car.slug } })"
    class="group flex h-full flex-col rounded-[var(--radius-m)] bg-surface p-4 transition-[scale] duration-[var(--dur-fast)] ease-[var(--ease-out)] active:scale-[.99] sm:p-5"
  >
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="label-caps">{{ className(props.car.class) }}</p>
        <component :is="props.level" class="mt-1.5 text-step-1 font-medium leading-tight">{{ name }}</component>
        <p class="mt-1 text-[0.8125rem] text-ink-muted">{{ props.car.transmission[lang] }} · {{ props.car.fuel[lang] }} · {{ props.car.year }}</p>
      </div>
    </div>
    <CarImage :slug="props.car.slug" :alt="name" class="my-4 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
    <div class="mt-auto flex items-end justify-between gap-3">
      <p v-if="props.car.priceFrom" class="tnum whitespace-nowrap">
        <span class="block text-[0.75rem] text-ink-muted">{{ c.picks.from }}</span>
        <span class="text-step-2 font-medium wide"><span class="tbd" :data-tbd="c.tbd">{{ eur(props.car.priceFrom) }}</span></span>
        <span class="ml-1 text-[0.8125rem] text-ink-muted">{{ c.picks.perDay }}</span>
      </p>
      <p v-else class="text-[0.8125rem] text-ink-muted">{{ c.picks.onRequest }}</p>
      <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" aria-hidden="true">
        <svg viewBox="0 0 16 16" class="size-4" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
    </div>
  </NuxtLink>
</template>
