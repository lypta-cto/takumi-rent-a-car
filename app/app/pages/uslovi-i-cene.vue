<script setup lang="ts">
import { classes, fleet } from '~/data/fleet'

definePageMeta({ i18n: { paths: { en: '/terms-and-prices' } } })
const { c, lang, lp, eur } = useSite()
usePageSeo({ title: c.value.termsPage.title, description: c.value.termsPage.text })

const tier = ref(0) // index into termsPage.days
const count = (id: string) => fleet.filter(f => f.class === id).length
</script>

<template>
  <div class="wrap pt-[clamp(32px,5vw,64px)]">
    <SectionHead :title="c.termsPage.title" :text="c.termsPage.text" level="h1" />

    <!-- Prices by class, with a rental-length switch -->
    <section class="mt-[clamp(40px,6vw,72px)]" aria-labelledby="prices">
      <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="prices" class="text-step-2">{{ c.termsPage.priceTitle }}</h2>
        <div class="flex items-center gap-3">
          <span id="duration" class="hidden text-[0.875rem] text-ink-muted sm:block">{{ c.termsPage.duration }}</span>
          <div class="flex rounded-full bg-surface p-1" role="group" aria-labelledby="duration">
            <button
              v-for="(d, i) in c.termsPage.days" :key="d" type="button" :aria-pressed="tier === i"
              class="min-h-11 whitespace-nowrap rounded-full px-3.5 text-[0.875rem] tnum transition-[background-color,color,box-shadow] duration-[var(--dur-fast)] sm:px-4"
              :class="tier === i ? 'bg-ground text-ink shadow-[var(--shadow-1)]' : 'text-ink-muted hover:text-ink'"
              @click="tier = i"
            >{{ d }}</button>
          </div>
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink v-for="k in classes" :key="k.id" :to="lp({ name: 'flota', query: { klasa: k.id } })" class="group grid grid-cols-[44%_1fr] gap-x-3 rounded-[var(--radius-m)] bg-surface py-3 pl-1 pr-4 sm:flex sm:flex-col sm:p-5">
          <div class="col-start-2 row-start-1 flex flex-col self-end sm:flex-row sm:self-stretch sm:items-baseline sm:justify-between sm:gap-3">
            <h3 class="text-step-1 font-medium">{{ k[lang] }}</h3>
            <span class="text-[0.8125rem] text-ink-muted tnum">{{ c.classes.models(count(k.id)) }}</span>
          </div>
          <CarImage :slug="k.cover" :alt="k[lang]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" class="col-start-1 row-span-2 row-start-1 self-center transition-transform sm:self-stretch duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-[1.04] sm:my-2" />
          <p class="col-start-2 row-start-2 mt-2 flex flex-wrap items-baseline gap-x-1.5 self-start tnum sm:mt-0">
            <span class="text-step-3 font-medium leading-none wide"><span class="tbd" :data-tbd="c.tbd">{{ eur(k.prices[tier]) }}</span></span>
            <span class="text-[0.875rem] text-ink-muted">{{ c.picks.perDay }}</span>
          </p>
          <dl class="mt-4 hidden sm:block">
            <div v-for="(d, i) in c.termsPage.days" :key="d" class="flex items-baseline justify-between border-t border-line py-2 text-[0.875rem] transition-colors duration-[var(--dur-fast)]" :class="tier === i ? 'text-ink' : 'text-ink-muted'">
              <dt>{{ d }}</dt>
              <dd class="tnum" :class="tier === i ? 'font-medium' : ''">{{ eur(k.prices[i]) }}</dd>
            </div>
          </dl>
          <span class="mt-auto hidden items-center justify-between border-t border-line pt-3 text-[0.875rem] sm:inline-flex">
            {{ c.termsPage.seeModels }}
            <span class="inline-flex size-8 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" aria-hidden="true">
              <svg viewBox="0 0 16 16" class="size-3.5" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </span>
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- Included / extra -->
    <section class="mt-[var(--section)] grid gap-x-10 gap-y-12 md:grid-cols-2">
      <div v-for="(col, ci) in [{ t: c.termsPage.includedTitle, rows: c.termsPage.included }, { t: c.termsPage.extraTitle, rows: c.termsPage.extra }]" :key="col.t">
        <h2 class="text-step-2">{{ col.t }}</h2>
        <dl class="mt-5 border-t border-ink">
          <div v-for="r in col.rows" :key="r.k" class="grid grid-cols-[1.25rem_1fr] gap-x-3 border-b border-line py-3.5 sm:grid-cols-[1.25rem_1fr_auto] sm:items-baseline">
            <dt class="contents">
              <svg v-if="ci === 0" viewBox="0 0 16 16" class="size-4 translate-y-[3px] text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <svg v-else viewBox="0 0 16 16" class="size-4 translate-y-[3px] text-ink-muted" fill="none" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
              <span>{{ r.k }}</span>
            </dt>
            <Rich as="dd" :text="r.v" class="col-start-2 text-[0.9375rem] text-ink-muted tnum sm:col-start-3 sm:text-right" />
          </div>
        </dl>
      </div>
    </section>

    <!-- Rental terms + deposit -->
    <section class="mt-[var(--section)] grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h2 class="text-step-3">{{ c.termsPage.rulesTitle }}</h2>
        <dl class="mt-6 border-t border-line">
          <div v-for="r in c.termsPage.rules" :key="r.k" class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt class="font-medium">{{ r.k }}</dt>
            <Rich as="dd" :text="r.v" class="text-[0.9375rem] text-ink-muted" />
          </div>
        </dl>
      </div>
      <div class="on-field self-start rounded-[var(--radius-l)] bg-field p-[clamp(24px,3.5vw,40px)] text-on-field lg:col-span-4 lg:col-start-9">
        <h2 class="text-step-2">{{ c.termsPage.depositTitle }}</h2>
        <dl class="mt-6">
          <div v-for="(d, i) in c.termsPage.deposits" :key="d.l" class="flex flex-col border-t border-line-on-field py-5">
            <dt class="order-last mt-2 text-[0.875rem] text-muted-on-field">{{ d.l }}</dt>
            <Rich as="dd" :text="d.v" class="text-step-4 leading-none wide tnum" :class="i === 0 ? '' : 'text-muted-on-field'" />
          </div>
        </dl>
        <NuxtLink :to="lp({ name: 'flota', query: { klasa: 'premium' } })" class="btn btn-ghost mt-2">{{ c.termsPage.depositCta }} →</NuxtLink>
      </div>
    </section>

    <section class="pt-[var(--section)]">
      <Faq />
    </section>

    <!-- Next step -->
    <section class="pt-[var(--section)]">
      <div class="relative grid overflow-hidden rounded-[var(--radius-l)] bg-surface md:grid-cols-12 md:items-center">
        <div class="relative p-[clamp(24px,4.5vw,56px)] md:col-span-7">
          <h2 class="max-w-[18ch] text-step-3">{{ c.next.title }}</h2>
          <p class="mt-3 max-w-[44ch] text-ink-muted">{{ c.next.text }}</p>
          <div class="mt-8 flex flex-wrap gap-2">
            <NuxtLink :to="`${lp('kontakt')}#upit`" class="btn btn-dark">{{ c.next.cta }}</NuxtLink>
            <NuxtLink :to="lp('flota')" class="btn btn-light">{{ c.next.alt }}</NuxtLink>
          </div>
        </div>
        <CarImage slug="toyota-corolla-sedan" alt="" sizes="(min-width: 768px) 40vw, 90vw" class="-mt-4 mb-4 px-[10%] md:col-span-5 md:my-8 md:mr-6 md:px-0" />
      </div>
    </section>
  </div>
</template>
