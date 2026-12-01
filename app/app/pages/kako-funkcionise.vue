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
          <dd class="tnum whitespace-nowrap font-[family-name:var(--font-display)] text-step-2 font-bold leading-none text-accent min-[400px]:text-step-3">{{ f.v }}</dd>
        </div>
      </dl>
    </PageHero>

    <section class="wrap pt-[var(--section)]">
      <SectionHead :eyebrow="c.how.eyebrows.steps" :title="c.steps.title" :text="c.steps.text">
        <a :href="waLink(c.search.hello)" class="btn btn-light"><Icon name="whatsapp-logo" class="size-5 text-success" />{{ c.faq.cta }}</a>
      </SectionHead>
      <Steps class="mt-10" />
    </section>


    <!-- Return: graphite section with field-2 cards -->
    <section class="on-field relative mt-[var(--section)] overflow-hidden bg-field py-[var(--section)] text-on-field">
      <div class="pointer-events-none absolute -left-32 top-1/4 size-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_65%)]" aria-hidden="true" />
      <div class="wrap relative grid gap-10 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-5">
          <p v-reveal class="eyebrow">{{ c.how.eyebrows.return }}</p>
          <h2 v-reveal class="mt-3 text-step-3 ">{{ c.how.returnTitle }}</h2>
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
