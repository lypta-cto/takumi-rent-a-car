<script setup lang="ts">
// The one memorable moment: tap a numbered point on the car (or a row in the list) to see what is
// inspected there. Dots and list rows drive the same state.
const { c, lp } = useSite()
const active = ref(0)
const spot = computed(() => c.value.check.hotspots[active.value]!)
</script>

<template>
  <div class="grid overflow-hidden rounded-[var(--radius-l)] bg-surface lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
    <div class="p-[clamp(24px,4vw,56px)] pb-0 lg:col-span-5 lg:pb-0 lg:pr-0">
      <h2 class="text-step-3">{{ c.check.title }}</h2>
      <p class="mt-4 max-w-[46ch] text-ink-muted">{{ c.check.text }}</p>
    </div>

    <div class="relative px-[clamp(8px,3vw,40px)] pt-6 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:py-14">
      <div class="relative">
        <CarImage slug="toyota-rav4" alt="Toyota RAV4 Hybrid" sizes="(min-width: 1024px) 55vw, 95vw" />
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
            class="relative flex size-7 items-center justify-center rounded-full text-[0.75rem] font-medium tnum shadow-[var(--shadow-1)] transition-[background-color,color,scale,box-shadow] duration-[var(--dur-fast)] group-hover:scale-110"
            :class="active === i ? 'scale-110 bg-ink text-ground ring-[6px] ring-ink/15' : 'bg-ground text-ink ring-4 ring-ground/60'"
          >{{ h.n }}</span>
        </button>
      </div>
      <p class="mt-1 flex items-center justify-center gap-2 text-[0.8125rem] text-ink-muted">
        <svg viewBox="0 0 16 16" class="size-3.5" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="2.2" fill="currentColor" /><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.2" /></svg>
        {{ c.check.hint }}
      </p>
    </div>

    <div class="p-[clamp(24px,4vw,56px)] pt-6 lg:col-span-5 lg:row-start-2 lg:pr-0 lg:pt-8">
      <ol class="border-t border-line">
        <li v-for="(h, i) in c.check.hotspots" :key="h.n" class="border-b border-line">
          <button
            type="button"
            class="group grid min-h-12 w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-2 text-left"
            :aria-expanded="active === i"
            @click="active = i"
          >
            <span
              class="flex size-7 items-center justify-center rounded-full text-[0.75rem] tnum transition-[background-color,color,box-shadow] duration-[var(--dur-fast)]"
              :class="active === i ? 'bg-ink text-ground' : 'text-ink-muted shadow-[inset_0_0_0_1px_var(--line)] group-hover:text-ink group-hover:shadow-[inset_0_0_0_1px_var(--ink)]'"
            >{{ h.n }}</span>
            <span class="text-[0.9375rem] transition-colors duration-[var(--dur-fast)]" :class="active === i ? 'text-ink' : 'text-ink-muted group-hover:text-ink'">{{ h.title }}</span>
            <span class="label-caps hidden sm:block">{{ h.group }}</span>
          </button>
          <div class="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="active === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
            <p class="overflow-hidden pl-11 text-[0.9375rem] text-ink-muted">
              <span class="block pb-4">{{ h.text }}</span>
            </p>
          </div>
        </li>
      </ol>
      <p class="sr-only" aria-live="polite">{{ spot.n }} {{ spot.title }}: {{ spot.text }}</p>
      <NuxtLink :to="lp('kako-funkcionise')" class="btn btn-light mt-6 w-fit">{{ c.check.more }} →</NuxtLink>
    </div>
  </div>
</template>
