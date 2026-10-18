<script setup lang="ts">
const { c } = useSite()
const scene: Record<string, string> = { airport: 'airport', city: 'novi-beograd' }
// The home hero already shows the whole airport photo — here it is a close crop on the lit sign.
const zoom: Record<string, string> = { airport: 'scale-[1.6] origin-[86%_34%]' }
</script>

<template>
  <div class="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
    <article
      v-for="p in c.perks.items" :key="p.tag"
      class="on-photo relative flex aspect-[4/3] w-[82vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[var(--radius-m)] bg-field p-5 text-on-photo sm:w-[min(60vw,420px)] lg:aspect-[5/4] lg:w-auto"
    >
      <Scene v-if="scene[p.image]" :name="scene[p.image]!" :alt="''" :class="zoom[p.image]" />
      <!-- Own scrim (the zoomed scene pushes its wash out of frame): keeps the tag and title legible -->
      <div v-if="scene[p.image]" class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--wash)_72%,transparent)_0%,color-mix(in_srgb,var(--wash)_30%,transparent)_40%,transparent_65%)]" aria-hidden="true" />
      <CarImage v-else slug="lexus-nx-350h" alt="" class="absolute inset-x-[6%] top-[14%]" />
      <div class="relative">
        <span class="inline-flex rounded-full bg-on-photo/15 px-3 py-1 text-[0.75rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] backdrop-blur-sm">{{ p.tag }}</span>
        <h3 class="mt-3 max-w-[22ch] text-step-2 leading-tight">{{ p.title }}</h3>
      </div>
    </article>
  </div>
</template>
