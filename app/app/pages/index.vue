<script setup lang="ts">
import { fleet, classes } from '~/data/fleet'

const { c, lp, lang } = useSite()
usePageSeo({ title: c.value.meta.title, description: c.value.meta.description })

const filter = ref('')
const picks = computed(() => (filter.value ? fleet.filter(f => f.class === filter.value) : fleet).slice(0, 8))
const row = ref<HTMLElement>()
watch(filter, () => row.value?.scrollTo({ left: 0 }))
</script>

<template>
  <div>
    <!-- Hero: photo frame with the header on it, title bottom-left, enquiry card docked in the frame's foot -->
    <section class="pt-2">
      <div class="frame on-photo relative text-on-photo">
        <!-- Temporary hero clip (Coverr "A Woman Driving"): golden-hour close-up of a driver's hands on a Toyota wheel,
             lake and hills passing behind the windshield; 10.5 s loop with a 1 s crossfade.
             Poster/fallback = scenes/drive.webp (first frame of the same loop). Replace with the client's footage. -->
        <Scene name="drive" video="hero" wash="hero" eager position="var(--hero-pos)" class="[--hero-pos:54%_50%] [--media-scale:1.25] md:[--hero-pos:center_50%] md:[--media-scale:1]" />
        <!-- Extra scrim under the title only (bottom-left), on top of the scene's own hero wash -->
        <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top_right,color-mix(in_srgb,var(--wash)_60%,transparent)_0%,color-mix(in_srgb,var(--wash)_25%,transparent)_35%,transparent_60%)] max-sm:bg-[linear-gradient(to_top,color-mix(in_srgb,var(--wash)_70%,transparent)_0%,color-mix(in_srgb,var(--wash)_55%,transparent)_45%,transparent_70%)]" aria-hidden="true" />
        <SiteHeader overlay />
        <div class="relative flex min-h-[min(94svh,900px)] flex-col justify-end px-2 pb-2 pt-28 sm:px-[clamp(12px,3vw,40px)] sm:pb-[clamp(12px,3vw,40px)] max-sm:min-h-0 max-sm:pt-[max(200px,min(44svh,380px))]">
          <div class="px-3 pb-6 sm:px-[clamp(8px,1.5vw,24px)] sm:pb-8">
            <p class="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full bg-wash/25 p-1 pr-3.5 text-[0.8125rem] max-[379px]:gap-2 max-[379px]:pr-3 max-[379px]:text-[0.75rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,.22)] backdrop-blur-md">
              <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-on-photo px-2.5 py-1 font-medium text-ink">
                <svg viewBox="0 0 16 16" class="size-3.5 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
                {{ c.hero.badge }}
              </span>
              <span class="truncate">{{ c.hero.chip }}</span>
            </p>
            <h1 class="max-w-[16ch] text-step-5 text-balance">{{ c.hero.title }}</h1>
          </div>
          <InquiryForm variant="bar" />
        </div>
      </div>
    </section>

    <!-- Fleet picks -->
    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.picks.title" :text="c.picks.text">
        <div class="no-scrollbar -mx-[var(--gutter)] flex max-w-[100vw] gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0" role="group" :aria-label="c.search.class">
          <button
            v-for="k in [{ id: '', label: c.picks.all }, ...classes.map(x => ({ id: x.id, label: x[lang] }))]" :key="k.id"
            type="button" :aria-pressed="filter === k.id"
            class="min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[0.875rem] transition-[background-color,color,box-shadow] duration-[var(--dur-fast)] active:scale-[.98]"
            :class="filter === k.id ? 'bg-ink text-ground' : 'bg-ground shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)]'"
            @click="filter = k.id"
          >{{ k.label }}</button>
        </div>
      </SectionHead>
      <!-- Up to 1279px: one row that scrolls sideways (next card peeks); 4-column grid from xl (a 4-up card is too narrow for the price line below that) -->
      <div ref="row" class="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-1 xl:mx-0 xl:grid xl:snap-none xl:grid-cols-4 xl:overflow-visible xl:px-0 xl:pb-0">
        <CarCard v-for="(car, i) in picks" :key="car.slug" v-reveal="(i % 4) * 60" :car="car" class="w-[min(82vw,320px)] shrink-0 snap-start xl:w-auto" />
      </div>
      <div class="mt-10 flex justify-center">
        <NuxtLink :to="lp('flota')" class="btn btn-light">{{ c.picks.more }} →</NuxtLink>
      </div>
    </section>

    <!-- Classes -->
    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.classes.title" :text="c.classes.text">
        <NuxtLink :to="lp('flota')" class="btn btn-light">{{ c.classes.browse }} →</NuxtLink>
      </SectionHead>
      <ClassTiles class="mt-8" />
    </section>

    <!-- Steps -->
    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.steps.title" :text="c.steps.text" />
      <Steps class="mt-10" />
    </section>

    <!-- 40 points -->
    <section class="wrap pt-[var(--section)]">
      <CheckHotspots />
    </section>

    <!-- Perks -->
    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.perks.title" :text="c.perks.text" />
      <Perks class="mt-8" />
    </section>

    <!-- Fine print + numbers -->
    <section class="wrap pt-[var(--section)]">
      <FinePrint />
    </section>

    <!-- Banner -->
    <section class="pt-[var(--section)]">
      <div class="frame on-photo relative flex min-h-[520px] items-end text-on-photo">
        <Scene name="road" alt="" wash="full" />
        <div class="relative w-full p-[clamp(24px,5vw,72px)]">
          <h2 class="max-w-[18ch] text-step-4">{{ c.banner.title }}</h2>
          <p class="mt-4 max-w-[48ch] text-on-photo/80">{{ c.banner.text }}</p>
          <NuxtLink :to="lp('flota')" class="btn mt-8 bg-on-photo text-ink">{{ c.banner.cta }} →</NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="wrap pt-[var(--section)]">
      <Faq />
    </section>
  </div>
</template>
