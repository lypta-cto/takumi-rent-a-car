<script setup lang="ts">
import type { IconName } from '~/utils/icons'

// Four steps as white cards (same pattern as the home page): icon tile, big outline number, title, text.
const { c } = useSite()
const icons: IconName[] = ['chat-circle-dots', 'seal-check', 'airplane-landing', 'key']
</script>

<template>
  <ol class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    <li
      v-for="(s, i) in c.steps.items" :key="s.title" v-reveal="i * 70"
      class="step group relative rounded-[var(--radius-m)] bg-surface p-6 shadow-[var(--shadow-1)] ring-1 ring-line/70"
    >
      <div class="flex items-start justify-between">
        <span class="step-icon flex size-14 items-center justify-center rounded-[14px] bg-accent-soft text-accent-ink"><Icon :name="icons[i] ?? 'check-circle'" class="size-7" /></span>
        <span class="tnum font-[family-name:var(--font-display)] text-[2.5rem] font-bold leading-none text-line" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
      </div>
      <h3 class="mt-6 text-step-1 font-semibold">{{ s.title }}</h3>
      <p class="mt-2 text-[0.9375rem] text-ink-muted">{{ s.text }}</p>
    </li>
  </ol>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .step-icon { transition: transform var(--dur-base) var(--ease-out); }
  .step:hover .step-icon { transform: translateY(-3px) rotate(-4deg); }
}
</style>
