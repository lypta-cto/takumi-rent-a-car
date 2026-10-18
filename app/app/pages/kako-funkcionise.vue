<script setup lang="ts">
definePageMeta({ i18n: { paths: { en: '/how-it-works' } } })
const { c, lp, waLink } = useSite()
usePageSeo({ title: c.value.how.title, description: c.value.how.text })
</script>

<template>
  <div>
    <section class="pt-2">
      <div class="frame on-photo relative flex min-h-[clamp(420px,62vh,600px)] items-end text-on-photo">
        <Scene name="airport" alt="" eager position="50% 60%" />
        <!-- Local scrim under the text block only -->
        <div class="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(0deg,rgb(0_0_0/.6),rgb(0_0_0/0))]" aria-hidden="true" />
        <div class="relative grid w-full gap-8 p-[clamp(20px,5vw,64px)] lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <h1 class="text-step-5">{{ c.how.title }}</h1>
            <p class="mt-4 max-w-[46ch] text-step-0 text-on-photo/90">{{ c.how.text }}</p>
          </div>
          <dl class="grid grid-cols-3 gap-4 border-t border-on-photo/25 pt-5 lg:col-span-4 lg:col-start-9">
            <div v-for="f in c.how.facts" :key="f.l" class="flex flex-col">
              <dt class="order-last mt-1 text-[0.8125rem] leading-snug text-on-photo/80">{{ f.l }}</dt>
              <dd class="text-step-3 leading-none wide tnum">{{ f.v }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.steps.title" :text="c.steps.text">
        <a :href="waLink(c.search.hello)" class="btn btn-light">{{ c.faq.cta }} →</a>
      </SectionHead>
      <Steps class="mt-10" />
    </section>

    <section class="wrap pt-[var(--section)]">
      <CheckHotspots />
    </section>

    <section class="wrap pt-[var(--section)]">
      <SectionHead :title="c.how.checklistTitle" :text="c.how.checklistText" />
      <ChecklistGroups class="mt-10" />

      <!-- What you take with you: the signed report (sample) -->
      <div class="mt-12 grid gap-8 rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3.5vw,40px)] md:grid-cols-12 md:items-end">
        <div class="md:col-span-4">
          <p class="label-caps">{{ c.how.sheet.sample }}</p>
          <p class="mt-2 text-step-2 leading-tight">{{ c.how.sheet.title }}</p>
          <p class="mt-1 text-[0.875rem] text-ink-muted">{{ c.how.sheet.car }}</p>
        </div>
        <div class="md:col-span-4">
          <p class="flex items-baseline gap-2 tnum"><span class="text-step-3 leading-none wide">40/40</span> <span class="text-[0.875rem] text-ink-muted">{{ c.how.sheet.ok }}</span></p>
          <div class="mt-3 flex gap-[3px]" aria-hidden="true">
            <span v-for="n in 40" :key="n" class="h-2.5 flex-1 rounded-full bg-success" :class="n % 10 === 0 ? 'mr-1.5 last:mr-0' : ''" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-6 md:col-span-4">
          <div v-for="(who, i) in [c.how.sheet.tech, c.how.sheet.client]" :key="who">
            <!-- Two different hands: a fast technician's scrawl with an underline flourish, a rounder customer's signature -->
            <svg viewBox="0 0 160 52" class="h-12 w-auto max-w-full text-ink" fill="none" aria-hidden="true">
              <g v-if="i === 0" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 37C12 24 17 9 22 8c4-1 1 15-3 29 5-11 11-20 15-18 3 2-3 13 0 14 3 1 7-11 11-11 4 0 1 10 5 10 4 0 7-8 11-8 3 0 1 7 5 7 5 0 9-14 13-21 2-3 5-3 4 1-2 8-8 19-6 21 3 2 8-8 12-8 4 0 2 7 6 7 6 0 12-7 18-9" stroke-width="1.5" />
                <path d="M14 44c26-4 58-5 92-9 16-2 30-6 42-12" stroke-width="1.2" />
                <path d="M104 18l3-1" stroke-width="1.6" />
              </g>
              <g v-else stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 33C14 17 26 6 31 12c3 4-7 21-12 22-5 1-2-8 9-10 8-2 12 2 10 6-1 3 4 3 8-2 3-4 6-5 6-1 0 4 3 5 7 1 3-3 5-4 5 0 0 4 4 4 8-1 6-7 12-17 14-15 2 3-6 18-4 20 2 2 10-6 16-6 6 0 2 7 8 6 8-1 18-8 30-10" stroke-width="1.5" />
                <path d="M86 7.5h.5" stroke-width="2.2" />
                <path d="M24 42c18 2 40 1 60-2" stroke-width="1.1" />
              </g>
            </svg>
            <p class="mt-1 border-t border-ink/40 pt-2 text-[0.8125rem] text-ink-muted">{{ who }}</p>
          </div>
        </div>
      </div>
      <Rich as="p" :text="c.how.checklistNote" class="mt-5 text-[0.8125rem] text-ink-muted" />
    </section>

    <section class="wrap pt-[var(--section)]">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="text-step-3">{{ c.how.returnTitle }}</h2>
          <p class="mt-3 max-w-[44ch] text-ink-muted">{{ c.how.returnText }}</p>
        </div>
        <dl class="border-t border-line lg:col-span-6 lg:col-start-7">
          <div v-for="r in c.how.returnItems" :key="r.k" class="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <dt class="font-medium">{{ r.k }}</dt>
            <Rich as="dd" :text="r.v" class="text-[0.9375rem] text-ink-muted" />
          </div>
        </dl>
      </div>
    </section>

    <!-- Next step -->
    <section class="wrap pt-[var(--section)]">
      <div class="relative grid overflow-hidden rounded-[var(--radius-l)] bg-surface md:grid-cols-12 md:items-center">
        <div class="relative p-[clamp(24px,4.5vw,56px)] md:col-span-7">
          <h2 class="text-step-3 max-w-[18ch]">{{ c.next.title }}</h2>
          <p class="mt-3 max-w-[44ch] text-ink-muted">{{ c.next.text }}</p>
          <div class="mt-8 flex flex-wrap gap-2">
            <NuxtLink :to="`${lp('kontakt')}#upit`" class="btn btn-dark">{{ c.next.cta }}</NuxtLink>
            <NuxtLink :to="lp('flota')" class="btn btn-light">{{ c.next.alt }}</NuxtLink>
          </div>
        </div>
        <CarImage slug="lexus-nx-350h" alt="" sizes="(min-width: 768px) 40vw, 90vw" class="-mt-4 mb-4 px-[10%] md:col-span-5 md:my-6 md:-mr-[4%] md:px-0" />
      </div>
    </section>
  </div>
</template>
