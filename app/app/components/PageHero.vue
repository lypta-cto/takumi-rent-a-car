<script setup lang="ts">
// Inner-page head (v3): graphite band right under the sticky graphite header — breadcrumb, brass eyebrow,
// UPPERCASE Barlow Semi Condensed title, muted text. Optional `scene` puts a photo behind it with a wash
// from the left (like the home hero). The default slot sits under the text (facts, chips, actions).
const props = withDefaults(defineProps<{
  title: string
  text?: string
  eyebrow?: string
  crumb?: string
  scene?: string
  position?: string
}>(), { text: undefined, eyebrow: undefined, crumb: undefined, scene: undefined, position: 'center' })
const { c, lp, rich } = useSite()
</script>

<template>
  <section
    class="relative isolate overflow-hidden bg-field"
    :class="props.scene ? 'on-photo text-on-photo' : 'on-field text-on-field'"
  >
    <template v-if="props.scene">
      <Scene :name="props.scene" eager wash="none" :position="props.position" class="-z-10" />
      <div class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--wash)_90%,transparent)_0%,color-mix(in_srgb,var(--wash)_65%,transparent)_50%,color-mix(in_srgb,var(--wash)_25%,transparent)_100%)] max-md:bg-[linear-gradient(0deg,color-mix(in_srgb,var(--wash)_92%,transparent)_0%,color-mix(in_srgb,var(--wash)_62%,transparent)_60%,color-mix(in_srgb,var(--wash)_40%,transparent)_100%)]" aria-hidden="true" />
    </template>
    <template v-else>
      <div class="pointer-events-none absolute -right-40 -top-48 -z-10 size-[560px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_65%)]" aria-hidden="true" />
      <div class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-line-on-field" aria-hidden="true" />
    </template>

    <div class="wrap relative" :class="props.scene ? 'pb-[clamp(40px,6vw,72px)] pt-[clamp(72px,12vw,168px)]' : 'pb-[clamp(40px,5.5vw,72px)] pt-[clamp(20px,3vw,32px)]'">
      <nav :aria-label="c.car.breadcrumb" class="page-in text-[0.8125rem]" :class="props.scene ? 'text-on-photo/75' : 'text-muted-on-field'">
        <ol class="flex flex-wrap items-center gap-x-1.5">
          <li><NuxtLink :to="lp('index')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-accent">{{ c.nav.home }}</NuxtLink></li>
          <slot name="crumbs" />
          <li v-if="props.crumb" class="inline-flex items-center gap-1.5" aria-current="page">
            <Icon name="caret-down" class="size-3 -rotate-90 opacity-60" />
            <span :class="props.scene ? 'text-on-photo' : 'text-on-field'">{{ props.crumb }}</span>
          </li>
        </ol>
      </nav>
      <p v-if="props.eyebrow" class="page-in eyebrow mt-3 sm:mt-5" style="--d: 60ms">{{ props.eyebrow }}</p>
      <h1 class="page-in mt-3 max-w-[22ch] text-step-4 uppercase leading-[0.98]" style="--d: 120ms">{{ props.title }}</h1>
      <p
        v-if="props.text" class="page-in mt-4 max-w-[56ch] text-step-0"
        :class="props.scene ? 'text-on-photo/85' : 'text-muted-on-field'" style="--d: 180ms" v-html="rich(props.text)"
      />
      <div v-if="$slots.default" class="page-in" style="--d: 260ms"><slot /></div>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .page-in { animation: page-rise 800ms var(--ease-out) both; animation-delay: var(--d, 0ms); }
}
@keyframes page-rise { from { opacity: 0; transform: translateY(16px); } }
</style>
