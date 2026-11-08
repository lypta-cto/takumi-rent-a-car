<script setup lang="ts">
// Client's logo (wordmark from the Takumi badge, background removed). Silver + gold on transparent,
// so it is only placed on dark grounds (header frame, footer). The parent link carries the accessible name.
const props = withDefaults(defineProps<{ inverse?: boolean, size?: 'md' | 'lg' }>(), { inverse: true, size: 'md' })
</script>

<template>
  <img
    src="/logo/takumi-wordmark.webp"
    alt="Takumi Rent a Car"
    width="601" height="240"
    decoding="async"
    class="block w-auto select-none"
    :class="props.size === 'lg' ? 'h-16 sm:h-[72px]' : 'h-12 sm:h-14'"
    draggable="false"
  >
</template>
