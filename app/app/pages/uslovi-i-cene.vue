<script setup lang="ts">
import { fleet } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

definePageMeta({ i18n: { paths: { en: '/terms-and-prices' } } })
const { c, lang, lp, eur } = useSite()
usePageSeo({ title: c.value.termsPage.title, description: c.value.termsPage.text })

const tier = ref(0) // index into termsPage.days
const ruleIcons: IconName[] = ['steering-wheel', 'clipboard-text', 'gas-pump', 'credit-card', 'road-horizon']
</script>

<template>
  <div class="pb-[clamp(64px,8vw,112px)]">
    <PageHero :eyebrow="c.termsPage.eyebrow" :title="c.termsPage.title" :text="c.termsPage.text" :crumb="c.nav.terms" />

    <div class="wrap">
      <!-- Prices by class, with a rental-length switch -->
      <section class="pt-[clamp(40px,6vw,72px)]" aria-labelledby="prices">
        <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <p class="eyebrow">{{ c.termsPage.priceEyebrow }}</p>
            <h2 id="prices" class="mt-3 text-step-3 ">{{ c.termsPage.priceTitle }}</h2>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <CurrencySwitch />
            <span id="duration" class="text-[0.875rem] font-semibold">{{ c.termsPage.duration }}</span>
            <div class="grid w-full grid-cols-2 rounded-[var(--radius-s)] bg-surface p-1 shadow-[var(--shadow-1)] ring-1 ring-line/70 min-[480px]:flex min-[480px]:w-auto" role="group" aria-labelledby="duration">
              <button
                v-for="(d, i) in c.termsPage.days" :key="d" type="button" :aria-pressed="tier === i"
                class="min-h-11 whitespace-nowrap rounded-[8px] px-3.5 text-[0.875rem] font-semibold tnum transition-[background-color,color] duration-[var(--dur-fast)] sm:px-4"
                :class="tier === i ? 'bg-ink text-ground' : 'text-ink-muted hover:text-ink'"
                @click="tier = i"
              >{{ d }}</button>
            </div>
          </div>
        </div>

        <div class="mt-8 overflow-hidden rounded-[var(--radius-l)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70">
          <table class="w-full border-collapse text-left">
            <caption class="sr-only">{{ c.pricing.table }}</caption>
            <thead>
              <tr class="border-b border-line text-[0.8125rem] text-ink-muted">
                <th scope="col" class="py-3.5 pl-3 pr-2 font-semibold min-[360px]:px-4 sm:px-6">{{ c.pricing.car }}</th>
                <th
                  v-for="(d, i) in c.termsPage.days" :key="d" scope="col"
                  class="tnum whitespace-nowrap px-3 py-3.5 text-right font-semibold transition-colors duration-[var(--dur-fast)] sm:px-5"
                  :class="[tier === i ? 'bg-accent-soft text-ink' : '', tier === i ? '' : 'max-sm:hidden']"
                >{{ d }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="f in fleet" :key="f.slug" class="group border-b border-line last:border-0">
                <th scope="row" class="py-2.5 pl-3 pr-2 font-normal min-[360px]:px-4 sm:px-6">
                  <NuxtLink :to="lp({ name: 'flota-slug', params: { slug: f.slug } })" class="flex items-center gap-2.5 min-[360px]:gap-3 sm:gap-4">
                    <CarImage :slug="f.slug" alt="" sizes="96px" class="w-12 shrink-0 overflow-hidden rounded-[6px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:-translate-x-1 min-[360px]:w-16 sm:w-24" />
                    <span class="leading-tight"><span class="block font-semibold group-hover:text-accent-ink">{{ f.brand }} {{ f.model }}</span><span class="text-[0.8125rem] capitalize text-ink-muted">{{ f.year }} · {{ f.transmission[lang] }}</span></span>
                  </NuxtLink>
                </th>
                <td
                  v-for="(d, i) in c.termsPage.days" :key="d"
                  class="tnum whitespace-nowrap px-3 py-2.5 text-right transition-colors duration-[var(--dur-fast)] sm:px-5"
                  :class="[tier === i ? 'bg-accent-soft/60' : '', tier === i ? '' : 'max-sm:hidden']"
                >
                  <span v-if="f.rates" class="font-[family-name:var(--font-display)] text-step-1 font-bold" :class="tier === i ? 'text-accent-ink' : ''">{{ eur(f.rates[i]!) }}</span>
                  <span v-else class="text-[0.8125rem] text-ink-muted">{{ c.pricing.onRequestShort }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <PriceCalculator id="kalkulator" class="mt-6 scroll-mt-[96px]" />
      </section>

      <!-- Included / extra -->
      <section class="mt-[var(--section)] grid gap-4 md:grid-cols-2">
        <div
          v-for="(col, ci) in [{ t: c.termsPage.includedTitle, rows: c.termsPage.included }, { t: c.termsPage.extraTitle, rows: c.termsPage.extra }]" :key="col.t" v-reveal="ci * 70"
          class="rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3vw,32px)] shadow-[var(--shadow-1)] ring-1 ring-line/70"
        >
          <h2 class="flex items-center gap-3 text-step-2 font-semibold ">
            <span class="flex size-11 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon :name="ci === 0 ? 'check-circle' : 'hand-coins'" class="size-6" /></span>{{ col.t }}
          </h2>
          <dl class="mt-5">
            <div v-for="r in col.rows" :key="r.k" class="grid grid-cols-[1.25rem_1fr] gap-x-3 border-t border-line py-3.5 sm:grid-cols-[1.25rem_1fr_auto] sm:items-baseline">
              <dt class="contents">
                <Icon :name="ci === 0 ? 'check' : 'plus'" class="size-4 translate-y-[3px]" :class="ci === 0 ? 'text-success' : 'text-ink-muted'" />
                <span>{{ r.k }}</span>
              </dt>
              <Rich as="dd" :text="r.v" class="col-start-2 text-[0.9375rem] font-semibold tnum sm:col-start-3 sm:text-right" />
            </div>
          </dl>
        </div>
      </section>

      <!-- Rental terms + deposit -->
      <section class="mt-[var(--section)] grid gap-4 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p v-reveal class="eyebrow">{{ c.termsPage.rulesEyebrow }}</p>
          <h2 v-reveal class="mt-3 text-step-3 ">{{ c.termsPage.rulesTitle }}</h2>
          <dl class="mt-8 grid gap-2.5">
            <div v-for="(r, i) in c.termsPage.rules" :key="r.k" v-reveal="i * 40" class="grid grid-cols-[2.75rem_1fr] items-start gap-x-4 gap-y-1 rounded-[var(--radius-m)] bg-surface p-4 shadow-[var(--shadow-1)] ring-1 ring-line/70 sm:grid-cols-[2.75rem_9rem_1fr] sm:items-center">
              <dt class="contents">
                <span class="row-span-2 flex size-11 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink sm:row-span-1"><Icon :name="ruleIcons[i] ?? 'check-circle'" class="size-6" /></span>
                <span class="font-semibold">{{ r.k }}</span>
              </dt>
              <Rich as="dd" :text="r.v" class="col-start-2 text-[0.9375rem] text-ink-muted sm:col-start-3" />
            </div>
          </dl>
        </div>
        <div class="on-field relative isolate self-start overflow-hidden rounded-[var(--radius-l)] bg-field p-[clamp(24px,3.5vw,40px)] text-on-field lg:sticky lg:top-[96px] lg:col-span-4 lg:col-start-9">
          <div class="pointer-events-none absolute -right-28 -top-28 -z-10 size-[360px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_65%)]" aria-hidden="true" />
          <span class="flex size-12 items-center justify-center rounded-[12px] bg-accent/15 text-accent"><Icon name="shield-check" class="size-7" /></span>
          <h2 class="mt-5 text-step-2 font-semibold ">{{ c.termsPage.depositTitle }}</h2>
          <dl class="mt-4">
            <div v-for="d in c.termsPage.deposits" :key="d.l" class="flex flex-col border-t border-line-on-field py-5">
              <dt class="order-last mt-2 text-[0.875rem] text-muted-on-field">{{ d.l }}</dt>
              <Rich as="dd" :text="d.v" class="font-[family-name:var(--font-display)] text-step-4 font-bold leading-none text-accent tnum" />
            </div>
          </dl>
          <NuxtLink :to="lp('flota')" class="btn btn-accent group mt-2">{{ c.termsPage.depositCta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
        </div>
      </section>

      <section class="pt-[var(--section)]">
        <Faq />
      </section>

      <section class="pt-[var(--section)]">
        <NextStep slug="citroen-c3-aircross" />
      </section>
    </div>
  </div>
</template>
