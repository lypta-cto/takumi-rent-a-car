<script setup lang="ts">
// Tap a numbered point on the car (or a row in the list) to see what is inspected there.
// Dots and list rows drive the same state.
const { c, lp } = useSite()
const active = ref(0)
const spot = computed(() => c.value.check.hotspots[active.value]!)
</script>

<template>
  <div class="grid overflow-hidden rounded-[var(--radius-l)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
    <div class="p-[clamp(24px,4vw,56px)] pb-0 lg:col-span-5 lg:pb-0 lg:pr-0">
      <p v-reveal class="eyebrow">{{ c.how.eyebrows.check }}</p>
      <h2 v-reveal class="mt-3 text-step-3 uppercase">{{ c.check.title }}</h2>
      <p v-reveal class="mt-3 max-w-[46ch] text-ink-muted">{{ c.check.text }}</p>
    </div>

    <div class="relative mx-3 mt-6 rounded-[var(--radius-m)] bg-[radial-gradient(120%_80%_at_50%_100%,var(--accent-soft),var(--ground)_70%)] px-[clamp(8px,3vw,40px)] py-4 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:m-3 lg:flex lg:flex-col lg:justify-center lg:py-14">
      <div class="relative">
        <CarImage slug="citroen-c3-aircross" alt="Citroën C3 Aircross" sizes="(min-width: 1024px) 55vw, 95vw" />
        <button
          v-for="(h, i) in c.check.hotspots" :key="h.n"
          type="button"
          class="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          :style="{ left: `${h.x}%`, top: `${h.y}%` }"
          :aria-pressed="active === i"
          :aria-label="`${h.n} ${h.title}`"
          @click="active = i"
          @mouseenter="active = i"
        >
          <span
            class="relative flex size-7 items-center justify-center rounded-full text-[0.75rem] font-semibold tnum shadow-[var(--shadow-2)] transition-[background-color,color,scale,box-shadow] duration-[var(--dur-fast)] group-hover:scale-110"
            :class="active === i ? 'scale-110 bg-accent text-on-accent ring-[6px] ring-accent/30' : 'bg-ink text-ground ring-4 ring-surface/70'"
          >{{ h.n }}</span>
        </button>
      </div>
      <p class="mt-1 flex items-center justify-center gap-2 text-[0.8125rem] text-ink-muted">
        <Icon name="magnifying-glass" class="size-4 text-accent-ink" />
        {{ c.check.hint }}
      </p>
    </div>

    <div class="p-[clamp(24px,4vw,56px)] pt-6 lg:col-span-5 lg:row-start-2 lg:pr-0 lg:pt-8">
      <ol class="grid gap-1.5">
        <li v-for="(h, i) in c.check.hotspots" :key="h.n" class="rounded-[var(--radius-s)] transition-colors duration-[var(--dur-fast)]" :class="active === i ? 'bg-ground' : ''">
          <button
            type="button"
            class="group grid min-h-12 w-full grid-cols-[2rem_1fr_auto] items-center gap-3 px-2.5 py-2 text-left"
            :aria-expanded="active === i"
            @click="active = i"
          >
            <span
              class="flex size-8 items-center justify-center rounded-[8px] text-[0.75rem] font-semibold tnum transition-[background-color,color] duration-[var(--dur-fast)]"
              :class="active === i ? 'bg-accent text-on-accent' : 'bg-accent-soft text-accent-ink'"
            >{{ h.n }}</span>
            <span class="text-[0.9375rem] font-semibold transition-colors duration-[var(--dur-fast)]" :class="active === i ? 'text-ink' : 'text-ink-muted group-hover:text-ink'">{{ h.title }}</span>
            <span class="label-caps hidden sm:block">{{ h.group }}</span>
          </button>
          <div class="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="active === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
            <p class="overflow-hidden pl-[3.4rem] pr-3 text-[0.9375rem] text-ink-muted">
              <span class="block pb-3.5">{{ h.text }}</span>
            </p>
          </div>
        </li>
      </ol>
      <p class="sr-only" aria-live="polite">{{ spot.n }} {{ spot.title }}: {{ spot.text }}</p>
      <NuxtLink :to="`${lp('kako-funkcionise')}#checklista`" class="btn btn-light group mt-6 w-fit">
        {{ c.check.more }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
      </NuxtLink>
    </div>
  </div>
</template>
