<script setup lang="ts">
// Text logo: a square mark (a "T" whose stem ends in a tick — the signed inspection) + wordmark.
withDefaults(defineProps<{ inverse?: boolean }>(), { inverse: false })
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg viewBox="0 0 28 28" class="size-7 shrink-0" aria-hidden="true">
      <rect width="28" height="28" rx="8" :fill="inverse ? 'var(--ground)' : 'var(--ink)'" />
      <path d="M8 9.5h12M14 9.5v8.5l3 3" fill="none" :stroke="inverse ? 'var(--ink)' : 'var(--ground)'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span class="text-[1.1875rem] font-medium tracking-[-0.03em]">Takumi</span>
  </span>
</template>
