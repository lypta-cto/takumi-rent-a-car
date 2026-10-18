<script setup lang="ts">
// Full-bleed scene photo (/images/scenes/<name>.webp + -1200). Dark wash keeps overlaid text legible.
// Optional `video`: plays /videos/<video>.webm|mp4 (or -720.mp4 on small screens) over the photo once the
// file exists — never with reduced motion or data saver; the photo stays as the poster/fallback.
// --media-scale (set by the parent, default 1) zooms from the bottom edge to lift a low horizon.
const props = withDefaults(defineProps<{
  name: string
  alt?: string
  eager?: boolean
  wash?: 'bottom' | 'full' | 'hero' | 'none'
  position?: string
  video?: string
}>(), { alt: '', eager: false, wash: 'bottom', position: 'center', video: undefined })

const failed = ref(false)
const img = ref<HTMLImageElement>()
const videoSrc = ref<{ webm?: string, mp4: string } | null>(null)
const playing = ref(false)

onMounted(async () => {
  // The error event can fire before hydration attaches @error — check once mounted.
  if (img.value?.complete && !img.value.naturalWidth) failed.value = true
  if (!props.video) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  if (reduce || saveData) return
  const small = window.innerWidth < 768
  const mp4 = `/videos/${props.video}${small ? '-720' : ''}.mp4`
  const ok = await fetch(mp4, { method: 'HEAD' }).then(r => r.ok && (r.headers.get('content-type') ?? '').startsWith('video'), () => false)
  if (ok) videoSrc.value = { webm: small ? undefined : `/videos/${props.video}.webm`, mp4 }
})
</script>

<template>
  <div class="absolute inset-0 overflow-hidden bg-field-2">
    <img
      v-if="!failed"
      ref="img"
      :src="`/images/scenes/${props.name}.webp`"
      :srcset="`/images/scenes/${props.name}-1200.webp 1200w, /images/scenes/${props.name}.webp 2400w`"
      sizes="100vw"
      :alt="props.alt"
      :loading="props.eager ? 'eager' : 'lazy'"
      :fetchpriority="props.eager ? 'high' : undefined"
      decoding="async"
      class="size-full origin-bottom object-cover [scale:var(--media-scale,1)]"
      :style="{ objectPosition: props.position }"
      @error="failed = true"
    >
    <video
      v-if="videoSrc"
      class="absolute inset-0 size-full origin-bottom object-cover [scale:var(--media-scale,1)] transition-opacity duration-[900ms] ease-[var(--ease-out)]"
      :class="playing ? 'opacity-100' : 'opacity-0'"
      :style="{ objectPosition: props.position }"
      autoplay muted loop playsinline disablepictureinpicture preload="auto"
      aria-hidden="true"
      @playing="playing = true"
    >
      <source v-if="videoSrc.webm" :src="videoSrc.webm" type="video/webm">
      <source :src="videoSrc.mp4" type="video/mp4">
    </video>
    <div v-if="props.wash === 'bottom'" class="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.38)_0%,rgb(0_0_0/0)_22%,rgb(0_0_0/0)_45%,rgb(0_0_0/.62)_100%)]" />
    <div v-else-if="props.wash === 'full'" class="absolute inset-0 bg-wash/45" />
    <template v-else-if="props.wash === 'hero'">
      <!-- top for the nav, bottom-left for the title -->
      <div class="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.45)_0%,rgb(0_0_0/0)_24%,rgb(0_0_0/0)_40%,rgb(0_0_0/.72)_100%)]" />
      <div class="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/.5)_0%,rgb(0_0_0/.15)_45%,rgb(0_0_0/0)_70%)]" />
    </template>
  </div>
</template>
