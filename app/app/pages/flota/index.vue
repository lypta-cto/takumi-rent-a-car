<script setup lang="ts">
import { classes, fleet } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

definePageMeta({ i18n: { paths: { en: '/fleet' } } })
const { c, lang, lp, className, waLink, contact } = useSite()
usePageSeo({ title: c.value.fleetPage.title, description: c.value.fleetPage.text })

const route = useRoute()
const router = useRouter()
const active = computed(() => (route.query.klasa as string) || '')
// Free-text search (?q=toyota, ?q=karavan, ?q=hibrid): brand, model, class, fuel, gearbox.
const q = computed(() => String(route.query.q ?? '').trim())
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj')
const matches = (f: (typeof fleet)[number]) => {
  if (!q.value) return true
  const hay = norm([f.brand, f.model, className(f.class), f.class, f.fuel.sr, f.fuel.en, f.transmission.sr, f.transmission.en, f.color.sr, f.color.en, f.shape].join(' '))
  return norm(q.value).split(/\s+/).every(w => hay.includes(w))
}
const clearQ = () => router.replace({ query: active.value ? { klasa: active.value } : {} })
const sort = ref(0) // 0 recommended (data order) · 1 price ↑ · 2 price ↓
const cars = computed(() => {
  const list = (active.value ? fleet.filter(f => f.class === active.value) : [...fleet]).filter(matches)
  if (sort.value) list.sort((a, b) => ((a.priceFrom ?? 999) - (b.priceFrom ?? 999)) * (sort.value === 1 ? 1 : -1))
  return list
})
const pills = computed(() => [
  { id: '', label: c.value.picks.all, n: fleet.length },
  ...classes.map(k => ({ id: k.id, label: k[lang.value], n: fleet.filter(f => f.class === k.id).length })),
])

// Sticky filter bar under the 76px sticky header: hairline + blur once it sticks; changing the class
// while stuck brings the grid top back into view (just under the header).
const HEADER = 76
const sentinel = ref<HTMLElement>()
const stuck = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver(([e]) => { stuck.value = !e!.isIntersecting && e!.boundingClientRect.top < HEADER + 1 }, { rootMargin: `-${HEADER + 1}px 0px 0px 0px` })
  if (sentinel.value) io.observe(sentinel.value)
})
onBeforeUnmount(() => io?.disconnect())
function setClass(id: string) {
  router.replace({ query: { ...(id ? { klasa: id } : {}), ...(q.value ? { q: q.value } : {}) } })
  if (stuck.value && sentinel.value) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: sentinel.value.getBoundingClientRect().top + window.scrollY - HEADER, behavior: reduce ? 'auto' : 'smooth' })
  }
}
const ic = (n: string) => n as IconName
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const select = 'field min-h-11 cursor-pointer rounded-[var(--radius-s)] bg-surface bg-[position:right_14px_center] pl-4 pr-9 text-[0.875rem] font-medium shadow-[inset_0_0_0_1px_var(--line)] transition-shadow duration-[var(--dur-fast)] hover:shadow-[inset_0_0_0_1px_var(--ink)]'
</script>

<template>
  <div class="pb-[clamp(64px,8vw,112px)]">
    <PageHero :eyebrow="c.home.eyebrow" :title="c.fleetPage.title" :text="c.fleetPage.text" :crumb="c.nav.fleet">
      <ul class="mt-7 flex flex-wrap gap-2 text-[0.8125rem]">
        <li v-for="ch in c.home.chips" :key="ch.title" class="inline-flex items-center gap-2 rounded-full bg-on-field/8 py-1.5 pl-2 pr-3.5 ring-1 ring-line-on-field">
          <Icon :name="ic(ch.icon)" class="size-4 text-accent" />{{ ch.title }}
        </li>
      </ul>
    </PageHero>

    <div class="wrap pt-6">
      <p v-if="q" class="mb-2 inline-flex items-center gap-2 rounded-[var(--radius-s)] bg-surface py-1 pl-3 pr-1 text-[0.875rem] shadow-[var(--shadow-1)] ring-1 ring-line/70" role="status">
        <Icon name="magnifying-glass" class="size-4 text-accent-ink" />
        {{ c.home.searchFor }} <strong>„{{ q }}”</strong>
        <button type="button" class="inline-flex min-h-9 items-center gap-1 rounded-[8px] px-2.5 font-medium hover:bg-ground" @click="clearQ">{{ c.home.searchClear }}<Icon name="x" class="size-3.5" /></button>
      </p>
      <div ref="sentinel" class="h-px" aria-hidden="true" />
      <div
        class="sticky top-[76px] z-20 -mx-[var(--gutter)] border-b px-[var(--gutter)] py-2.5 transition-[background-color,border-color] duration-[var(--dur-fast)]"
        :class="stuck ? 'border-line bg-ground/92 backdrop-blur-lg' : 'border-transparent bg-ground'"
      >
        <div class="flex items-center justify-between gap-6">
          <div class="no-scrollbar -mx-[var(--gutter)] flex min-w-0 gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0" role="group" :aria-label="c.car.class">
            <button
              v-for="k in pills" :key="k.id"
              type="button" :aria-pressed="active === k.id"
              class="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--radius-s)] pl-4 pr-2.5 text-[0.875rem] font-semibold transition-[background-color,color,box-shadow] duration-[var(--dur-fast)]"
              :class="active === k.id ? 'bg-ink text-ground' : 'bg-surface shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)]'"
              @click="setClass(k.id)"
            >
              {{ k.label }}
              <span class="inline-flex min-w-6 justify-center rounded-[6px] px-1.5 py-0.5 text-[0.75rem] tnum" :class="active === k.id ? 'bg-accent text-on-accent' : 'bg-ground text-ink-muted'">{{ k.n }}</span>
            </button>
          </div>
          <div class="hidden shrink-0 items-center gap-5 lg:flex">
            <p class="text-[0.875rem] text-ink-muted tnum" role="status">{{ c.fleetPage.count(cars.length) }}</p>
            <label class="flex items-center gap-2 text-[0.875rem]">
              <span class="sr-only">{{ c.fleetPage.sort }}</span>
              <select v-model.number="sort" :class="select">
                <option v-for="(o, i) in c.fleetPage.sortOptions" :key="o" :value="i">{{ o }}</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <div class="mt-3 flex flex-wrap items-center justify-between gap-3 lg:hidden">
        <p class="text-[0.875rem] text-ink-muted tnum" role="status">
          {{ c.fleetPage.count(cars.length) }}<template v-if="classes.some(k => k.id === active)"> · {{ className(active) }}</template>
        </p>
        <label class="flex items-center gap-2 text-[0.875rem]">
          <span class="text-ink-muted">{{ c.fleetPage.sort }}</span>
          <select v-model.number="sort" :class="select">
            <option v-for="(o, i) in c.fleetPage.sortOptions" :key="o" :value="i">{{ o }}</option>
          </select>
        </label>
      </div>

      <div v-if="!cars.length" class="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius-l)] bg-surface p-[clamp(24px,4vw,48px)] shadow-[var(--shadow-1)] ring-1 ring-line/70">
        <span class="flex size-12 items-center justify-center rounded-[12px] bg-accent-soft text-accent-ink"><Icon name="magnifying-glass" class="size-6" /></span>
        <p class="text-step-2 font-semibold">{{ c.fleetPage.empty }}</p>
        <button type="button" class="btn btn-dark" @click="clearQ(); setClass('')">{{ c.fleetPage.emptyCta }}</button>
      </div>

      <TransitionGroup v-else tag="ul" name="cell" class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="car in cars" :key="car.slug"><OfferCard :car="car" /></li>
      </TransitionGroup>

      <!-- Help: graphite band, full width -->
      <section class="on-field relative isolate mt-10 overflow-hidden rounded-[var(--radius-l)] bg-field p-[clamp(24px,4vw,48px)] text-on-field">
        <div class="pointer-events-none absolute -right-24 -top-40 -z-10 size-[440px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_20%,transparent),transparent_65%)]" aria-hidden="true" />
        <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div class="flex items-start gap-4">
            <span class="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-accent/15 text-accent"><Icon name="headset" class="size-6" /></span>
            <div>
              <h2 class="text-step-2 font-semibold uppercase">{{ c.fleetPage.helpTitle }}</h2>
              <p class="mt-2 max-w-[48ch] text-[0.9375rem] text-muted-on-field">{{ c.fleetPage.helpText }}</p>
            </div>
          </div>
          <div class="flex shrink-0 flex-wrap gap-3">
            <a :href="waLink(c.search.hello)" class="btn btn-accent"><Icon name="whatsapp-logo" class="size-5" />{{ c.nav.whatsapp }}</a>
            <a :href="tel" class="btn bg-on-field/10 ring-1 ring-on-field/20 hover:bg-on-field/15"><Icon name="phone" class="size-5 text-accent" />{{ c.home.call }}</a>
          </div>
        </div>
      </section>

      <!-- In every price -->
      <div class="mt-4 flex flex-col gap-4 rounded-[var(--radius-l)] bg-surface p-5 shadow-[var(--shadow-1)] ring-1 ring-line/70 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <p class="label-caps">{{ c.fleetPage.includedLabel }}</p>
          <ul class="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
            <li v-for="item in c.car.includedList" :key="item" class="inline-flex items-center gap-2">
              <Icon name="check-circle" class="size-5 shrink-0 text-success" />
              <Rich :text="item" />
            </li>
          </ul>
        </div>
        <NuxtLink :to="lp('uslovi-i-cene')" class="btn btn-light group w-fit shrink-0">{{ c.fine.more }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
      </div>

      <p class="mt-5 text-[0.8125rem] text-ink-muted">* <Rich :text="c.home.priceNote" /> <Rich :text="c.fleetPage.note" /></p>
    </div>
  </div>
</template>

<style scoped>
.cell-move { transition: transform var(--dur-base) var(--ease-in-out); }
.cell-enter-active { transition: opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); }
.cell-enter-from { opacity: 0; transform: translateY(8px); }
.cell-leave-active { display: none; }
</style>
