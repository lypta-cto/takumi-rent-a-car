<script setup lang="ts">
import { classes, fleet } from '~/data/fleet'

definePageMeta({ i18n: { paths: { en: '/fleet' } } })
const { c, lang, lp, className, waLink, eur } = useSite()
usePageSeo({ title: c.value.fleetPage.title, description: c.value.fleetPage.text })

const route = useRoute()
const router = useRouter()
const active = computed(() => (route.query.klasa as string) || '')
// Free-text search from the home hero (?q=lexus, ?q=suv, ?q=hibrid): brand, model, class, fuel, gearbox.
const q = computed(() => String(route.query.q ?? '').trim())
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj')
const matches = (f: (typeof fleet)[number]) => {
  if (!q.value) return true
  const hay = norm([f.brand, f.model, className(f.class), f.class, f.fuel.sr, f.fuel.en, f.transmission.sr, f.transmission.en, f.shape].join(' '))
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

// Sticky filter bar: hairline once it sticks; changing the class while stuck brings the grid top back into view.
const sentinel = ref<HTMLElement>()
const stuck = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver(([e]) => { stuck.value = !e!.isIntersecting && e!.boundingClientRect.top < 76 }, { rootMargin: '-76px 0px 0px 0px' })
  if (sentinel.value) io.observe(sentinel.value)
})
onBeforeUnmount(() => io?.disconnect())
function setClass(id: string) {
  router.replace({ query: { ...(id ? { klasa: id } : {}), ...(q.value ? { q: q.value } : {}) } })
  if (stuck.value && sentinel.value) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: sentinel.value.getBoundingClientRect().top + window.scrollY - 76, behavior: reduce ? 'auto' : 'smooth' })
  }
}
const carLink = (slug: string) => lp({ name: 'flota-slug', params: { slug } })
</script>

<template>
  <div class="wrap pt-[clamp(32px,5vw,64px)]">
    <SectionHead :title="c.fleetPage.title" :text="c.fleetPage.text" level="h1" />

    <p v-if="q" class="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-s)] bg-surface py-1 pl-4 pr-1 text-[0.875rem]" role="status">
      {{ c.home.searchFor }} <strong>„{{ q }}”</strong>
      <button type="button" class="inline-flex min-h-9 items-center rounded-[8px] px-3 font-bold hover:bg-ground" @click="clearQ">{{ c.home.searchClear }} ×</button>
    </p>
    <div ref="sentinel" class="mt-8 h-px" aria-hidden="true" />
    <div
      class="sticky top-[76px] z-20 -mx-[var(--gutter)] border-b bg-ground px-[var(--gutter)] py-2.5 transition-colors duration-[var(--dur-fast)]"
      :class="stuck ? 'border-line' : 'border-transparent'"
    >
      <div class="flex items-center justify-between gap-6">
      <div class="no-scrollbar -mx-[var(--gutter)] flex min-w-0 gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0" role="group" :aria-label="c.car.class">
        <button
          v-for="k in pills" :key="k.id"
          type="button" :aria-pressed="active === k.id"
          class="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full pl-4 pr-3 text-[0.875rem] transition-[background-color,color,box-shadow] duration-[var(--dur-fast)]"
          :class="active === k.id ? 'bg-ink text-ground' : 'shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)]'"
          @click="setClass(k.id)"
        >
          {{ k.label }}
          <span class="inline-flex min-w-6 justify-center rounded-full px-1.5 text-[0.75rem] tnum" :class="active === k.id ? 'bg-ground/15' : 'bg-surface text-ink-muted'">{{ k.n }}</span>
        </button>
      </div>
      <div class="hidden shrink-0 items-center gap-5 lg:flex">
        <p class="text-[0.875rem] text-ink-muted tnum" role="status">{{ c.fleetPage.count(cars.length) }}</p>
        <label class="flex items-center gap-2 text-[0.875rem]">
          <span class="sr-only">{{ c.fleetPage.sort }}</span>
          <select v-model.number="sort" class="field min-h-11 cursor-pointer rounded-full bg-surface bg-[position:right_14px_center] pl-4 pr-9 text-[0.875rem]">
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
        <select v-model.number="sort" class="field min-h-11 cursor-pointer rounded-full bg-surface bg-[position:right_14px_center] pl-4 pr-9 text-[0.875rem]">
          <option v-for="(o, i) in c.fleetPage.sortOptions" :key="o" :value="i">{{ o }}</option>
        </select>
      </label>
    </div>

    <div v-if="!cars.length" class="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius-l)] bg-surface p-[clamp(24px,4vw,48px)]">
      <p class="text-step-2">{{ c.fleetPage.empty }}</p>
      <button type="button" class="btn btn-dark" @click="setClass('')">{{ c.fleetPage.emptyCta }}</button>
    </div>

    <TransitionGroup v-else tag="ul" name="cell" class="mt-3 grid lg:mt-4 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="car in cars" :key="car.slug">
        <!-- Phone: a dense row, so eleven cars are not eleven screens -->
        <NuxtLink :to="carLink(car.slug)" class="group grid grid-cols-[44%_1fr] items-center gap-3 rounded-[var(--radius-m)] bg-surface py-3 pl-1 pr-4 sm:hidden">
          <CarImage :slug="car.slug" :alt="`${car.brand} ${car.model}`" sizes="45vw" />
          <div class="min-w-0">
            <p class="label-caps">{{ className(car.class) }}</p>
            <h2 class="mt-1 text-step-0 font-medium leading-tight">{{ car.brand }} {{ car.model }}</h2>
            <p class="mt-0.5 text-[0.75rem] text-ink-muted">{{ car.transmission[lang] }} · {{ car.fuel[lang] }}</p>
            <p v-if="car.priceFrom" class="mt-2.5 flex flex-wrap items-baseline gap-x-1 tnum">
              <span class="text-[0.75rem] text-ink-muted">{{ c.picks.from.toLowerCase() }}</span>
              <span class="text-step-1 font-medium wide"><span class="tbd" :data-tbd="c.tbd">{{ eur(car.priceFrom) }}</span></span>
              <span class="text-[0.75rem] text-ink-muted">{{ c.picks.perDay }}</span>
            </p>
          </div>
        </NuxtLink>
        <div class="hidden h-full sm:block">
          <CarCard :car="car" level="h2" />
        </div>
      </li>
      <li key="help" class="sm:col-span-2 lg:col-span-1">
        <div class="flex h-full flex-col justify-between gap-8 rounded-[var(--radius-m)] bg-field p-6 text-on-field sm:p-7">
          <div>
            <h2 class="text-step-2 leading-tight">{{ c.fleetPage.helpTitle }}</h2>
            <p class="mt-3 max-w-[36ch] text-[0.9375rem] text-muted-on-field">{{ c.fleetPage.helpText }}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <NuxtLink :to="`${lp('kontakt')}#upit`" class="btn bg-on-field text-field">{{ c.next.cta }}</NuxtLink>
            <a :href="waLink(c.search.hello)" class="btn btn-ghost">{{ c.nav.whatsapp }}</a>
          </div>
        </div>
      </li>
    </TransitionGroup>

    <div class="mt-10 flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
        <p class="text-[0.8125rem] text-ink-muted">{{ c.fleetPage.includedLabel }}</p>
        <ul class="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.875rem]">
          <li v-for="item in c.car.includedList" :key="item" class="inline-flex items-center gap-2">
            <svg viewBox="0 0 16 16" class="size-3.5 shrink-0 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <Rich :text="item" />
          </li>
        </ul>
      </div>
      <NuxtLink :to="lp('uslovi-i-cene')" class="btn btn-light w-fit shrink-0">{{ c.fine.more }} →</NuxtLink>
    </div>

    <Rich as="p" :text="c.fleetPage.note" class="mt-6 text-[0.8125rem] text-ink-muted" />
  </div>
</template>

<style scoped>
.cell-move { transition: transform var(--dur-base) var(--ease-in-out); }
.cell-enter-active { transition: opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); }
.cell-enter-from { opacity: 0; transform: translateY(8px); }
.cell-leave-active { display: none; }
</style>
