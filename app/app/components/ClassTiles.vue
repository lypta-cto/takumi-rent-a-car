<script setup lang="ts">
import { classes, fleet } from '~/data/fleet'

const { c, lp, lang, eur } = useSite()
</script>

<template>
  <div class="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
    <NuxtLink
      v-for="k in classes" :key="k.id"
      :to="lp({ name: 'flota', query: { klasa: k.id } })"
      class="group w-[72vw] max-w-[300px] shrink-0 snap-start rounded-[var(--radius-m)] bg-surface p-4 sm:w-auto sm:max-w-none sm:p-5"
    >
      <p class="flex items-baseline justify-between gap-3">
        <span class="text-step-0 font-medium">{{ k[lang] }}</span>
        <span class="shrink-0 text-[0.8125rem] text-ink-muted tnum">{{ c.classes.models(fleet.filter(f => f.class === k.id).length) }}</span>
      </p>
      <p class="mt-0.5 text-[0.8125rem] text-ink-muted tnum">{{ c.picks.from.toLowerCase() }} <span class="tbd whitespace-nowrap" :data-tbd="c.tbd">{{ eur(k.prices[2]) }}</span> {{ c.picks.perDay }}</p>
      <CarImage :slug="k.cover" :alt="k[lang]" class="mt-2 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-[1.04]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 72vw" />
    </NuxtLink>
  </div>
</template>
