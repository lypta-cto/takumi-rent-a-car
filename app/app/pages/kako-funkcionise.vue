<script setup lang="ts">
import type { IconName } from '~/utils/icons'

definePageMeta({ i18n: { paths: { en: '/how-it-works' } } })
const { c, waLink } = useSite()
usePageSeo({ title: c.value.how.title, description: c.value.how.text })
const returnIcons: IconName[] = ['map-pin', 'clock', 'clipboard-text', 'gas-pump']
</script>

<template>
  <div class="pb-[clamp(64px,8vw,112px)]">
    <PageHero scene="airport" position="50% 60%" :eyebrow="c.how.eyebrow" :title="c.how.title" :text="c.how.text" :crumb="c.nav.how">
      <dl class="mt-10 grid max-w-[640px] grid-cols-3 gap-2">
        <div v-for="f in c.how.facts" :key="f.l" class="flex flex-col rounded-[var(--radius-s)] bg-wash/45 p-3 ring-1 ring-on-photo/12 backdrop-blur-md sm:p-4">
          <dt class="order-last mt-1.5 text-[0.8125rem] leading-snug text-on-photo/75">{{ f.l }}</dt>
          <dd class="tnum font-[family-name:var(--font-display)] text-step-3 font-bold leading-none text-accent">{{ f.v }}</dd>
        </div>
      </dl>
    </PageHero>

    <section class="wrap pt-[var(--section)]">
      <SectionHead :eyebrow="c.how.eyebrows.steps" :title="c.steps.title" :text="c.steps.text">
        <a :href="waLink(c.search.hello)" class="btn btn-light"><Icon name="whatsapp-logo" class="size-5 text-success" />{{ c.faq.cta }}</a>
      </SectionHead>
      <Steps class="mt-10" />
    </section>

    <section class="wrap pt-[var(--section)]">
      <CheckHotspots />
    </section>

    <section id="checklista" class="wrap scroll-mt-[96px] pt-[var(--section)]">
      <SectionHead :eyebrow="c.how.eyebrows.checklist" :title="c.how.checklistTitle" :text="c.how.checklistText" />
      <ChecklistGroups class="mt-10" />

      <!-- What you take with you: the signed report (sample) -->
      <div class="mt-4 grid gap-8 rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3.5vw,40px)] shadow-[var(--shadow-1)] ring-1 ring-line/70 md:grid-cols-12 md:items-end">
        <div class="flex items-start gap-4 md:col-span-4">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-accent-soft text-accent-ink"><Icon name="clipboard-text" class="size-6" /></span>
          <div>
            <p class="label-caps">{{ c.how.sheet.sample }}</p>
            <p class="mt-1 text-step-2 font-semibold leading-tight">{{ c.how.sheet.title }}</p>
            <p class="mt-1 text-[0.875rem] text-ink-muted">{{ c.how.sheet.car }}</p>
          </div>
        </div>
        <div class="md:col-span-4">
          <p class="flex items-baseline gap-2 tnum"><span class="font-[family-name:var(--font-display)] text-step-3 font-bold leading-none text-accent-ink">40/40</span> <span class="text-[0.875rem] text-ink-muted">{{ c.how.sheet.ok }}</span></p>
          <div class="mt-3 flex gap-[3px]" aria-hidden="true">
            <span v-for="n in 40" :key="n" class="h-2.5 flex-1 rounded-[2px] bg-accent" :class="n % 10 === 0 ? 'mr-1.5 last:mr-0' : ''" />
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

    <!-- Return: graphite section with field-2 cards -->
    <section class="on-field relative mt-[var(--section)] overflow-hidden bg-field py-[var(--section)] text-on-field">
      <div class="pointer-events-none absolute -left-32 top-1/4 size-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_65%)]" aria-hidden="true" />
      <div class="wrap relative grid gap-10 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-5">
          <p v-reveal class="eyebrow">{{ c.how.eyebrows.return }}</p>
          <h2 v-reveal class="mt-3 text-step-3 uppercase">{{ c.how.returnTitle }}</h2>
          <p v-reveal class="mt-3 max-w-[44ch] text-muted-on-field">{{ c.how.returnText }}</p>
        </div>
        <dl class="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          <div v-for="(r, i) in c.how.returnItems" :key="r.k" v-reveal="(i % 2) * 70" class="rounded-[var(--radius-m)] bg-field-2 p-5 ring-1 ring-line-on-field">
            <dt class="text-step-1 font-semibold">
              <span class="mb-4 flex size-11 items-center justify-center rounded-[10px] bg-accent/15 text-accent"><Icon :name="returnIcons[i] ?? 'check-circle'" class="size-6" /></span>{{ r.k }}
            </dt>
            <Rich as="dd" :text="r.v" class="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-on-field" />
          </div>
        </dl>
      </div>
    </section>

    <section class="wrap pt-[var(--section)]">
      <NextStep slug="vw-passat-variant" />
    </section>
  </div>
</template>
