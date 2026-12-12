<script setup lang="ts">
// Closing call to action on inner pages: graphite card, title + two actions, a car on a brass glow.
const props = withDefaults(defineProps<{ slug?: string }>(), { slug: 'toyota-corolla' })
const { c, lp, waLink } = useSite()
</script>

<template>
  <div class="on-field relative isolate grid overflow-hidden rounded-[var(--radius-l)] bg-field text-on-field md:grid-cols-12 md:items-center">
    <div class="pointer-events-none absolute -bottom-40 -right-24 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_26%,transparent),transparent_65%)]" aria-hidden="true" />
    <div class="relative p-[clamp(24px,4.5vw,56px)] md:col-span-7">
      <p v-reveal class="eyebrow">{{ c.home.ctaEyebrow }}</p>
      <h2 v-reveal="60" class="mt-3 max-w-[18ch] text-step-3 ">{{ c.next.title }}</h2>
      <p v-reveal="120" class="mt-3 max-w-[44ch] text-muted-on-field">{{ c.next.text }}</p>
      <div v-reveal="180" class="mt-8 flex flex-wrap gap-3">
        <NuxtLink :to="`${lp('kontakt')}#upit`" class="btn btn-accent group min-h-12 px-6">
          {{ c.next.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
        </NuxtLink>
        <a :href="waLink(c.search.hello)" class="btn min-h-12 bg-on-field/10 px-6 ring-1 ring-on-field/20 hover:bg-on-field/15">
          <Icon name="whatsapp-logo" class="size-5 text-accent" />{{ c.nav.whatsapp }}
        </a>
      </div>
    </div>
    <div class="relative px-[8%] pb-6 md:col-span-5 md:px-0 md:py-8 md:pr-8">
      <CarImage :slug="props.slug" alt="" sizes="(min-width: 768px) 40vw, 90vw" class="overflow-hidden rounded-[var(--radius-m)]" />
    </div>
  </div>
</template>
