<script setup lang="ts">
// /v2 only. Client's logo (wordmark from the Takumi badge, background removed). Two tones:
// dark = ink chrome + gold band for white grounds (header, footer bar); light = original silver for dark grounds.
// The parent link carries the accessible name.
const props = withDefaults(defineProps<{ tone?: 'dark' | 'light', size?: 'sm' | 'md' | 'lg' }>(), { tone: 'dark', size: 'md' })
const src = computed(() => (props.tone === 'dark' ? '/logo/takumi-wordmark-dark.webp' : '/logo/takumi-wordmark.webp'))
const h = { sm: 'h-9', md: 'h-11 sm:h-12', lg: 'h-14 sm:h-16' }
</script>

<template>
  <img :src="src" alt="" width="601" height="240" decoding="async"
    class="block w-auto select-none" :class="h[props.size]" draggable="false">
</template>
