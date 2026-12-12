<script setup lang="ts">
import { carImage, carPhoto } from '~/data/fleet'

// Default: photo of the car in a street setting (3:2, cover — the parent rounds and clips it).
// `cutout`: the car alone on a transparent canvas (1600×900), for decorative spots. Falls back to an outline.
const props = withDefaults(defineProps<{ slug: string, alt: string, eager?: boolean, sizes?: string, cutout?: boolean }>(), { eager: false, sizes: '(min-width: 1024px) 25vw, 90vw', cutout: false })
// Responsive variants through @nuxt/image (IPX): a 175px phone thumbnail no longer downloads the full file.
const $img = useImage()
const file = computed(() => (props.cutout ? carImage(props.slug) : carPhoto(props.slug)))
const widths = computed(() => (props.cutout ? [400, 800, 1200, 1600] : [400, 800, 1200, 1500]))
const src = computed(() => $img(file.value, { width: 800, format: 'webp' }))
const srcset = computed(() => widths.value.map(w => `${$img(file.value, { width: w, format: 'webp' })} ${w}w`).join(', '))
const failed = ref(false)
const img = ref<HTMLImageElement>()
// The error event can fire before hydration attaches @error — check once mounted.
onMounted(() => { if (img.value?.complete && !img.value.naturalWidth) failed.value = true })
</script>

<template>
  <div class="relative" :class="props.cutout ? 'aspect-[16/9]' : 'aspect-[3/2] bg-ground'">
    <img
      v-if="!failed"
      ref="img"
      :src="src"
      :srcset="srcset"
      :sizes="props.sizes"
      :alt="props.alt"
      :width="props.cutout ? 1600 : 1500"
      :height="props.cutout ? 900 : 1000"
      :loading="props.eager ? 'eager' : 'lazy'"
      decoding="async"
      class="absolute inset-0 size-full"
      :class="props.cutout ? 'object-contain' : 'object-cover'"
      @error="failed = true"
    >
    <svg v-else class="absolute inset-[8%] text-ink-muted" viewBox="0 0 600 220" fill="none" role="img" :aria-label="props.alt">
      <path d="M54 176 L52 120 Q54 104 78 98 L136 92 Q172 56 236 50 L384 48 Q420 50 444 86 L468 108 Q530 114 546 126 L550 160 Q550 174 538 176 Z" stroke="currentColor" stroke-width="1.5" />
      <circle cx="146" cy="176" r="32" stroke="currentColor" stroke-width="1.5" fill="var(--surface)" />
      <circle cx="458" cy="176" r="32" stroke="currentColor" stroke-width="1.5" fill="var(--surface)" />
    </svg>
  </div>
</template>
