<script setup lang="ts">
import { classes, fleet, highlights } from '~/data/fleet'

definePageMeta({ i18n: { paths: { en: '/fleet/[slug]' } } })
const route = useRoute()
const { c, lp, lang, className, rich, waLink, eur } = useSite()
const car = computed(() => fleet.find(f => f.slug === route.params.slug))
if (!car.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })

const name = computed(() => `${car.value!.brand} ${car.value!.model}`)
usePageSeo({ title: name.value, description: `${name.value} — ${className(car.value!.class)}. ${c.value.meta.description}` })

const klass = computed(() => classes.find(k => k.id === car.value!.class)!)
const from = computed(() => car.value!.priceFrom ?? klass.value.prices[2])
const isLexus = computed(() => car.value!.brand === 'Lexus')
const equipment = computed(() => highlights[car.value!.slug] ?? [])

// 16px line icons (one stroke set, drawn here — no icon font)
const icons: Record<string, string> = {
  class: '<path d="M2.5 10.5v-2l1.6-3.5h7.8l1.6 3.5v2z"/><circle cx="5" cy="11.5" r="1.3"/><circle cx="11" cy="11.5" r="1.3"/>',
  year: '<rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M2.5 6.75h11M5.5 2v3M10.5 2v3"/>',
  gear: '<circle cx="4" cy="3.5" r="1.2"/><circle cx="8" cy="3.5" r="1.2"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="4" cy="12.5" r="1.2"/><circle cx="8" cy="12.5" r="1.2"/><path d="M4 4.7v6.6M8 4.7v6.6M12 4.7V8H4"/>',
  fuel: '<path d="M9 2 4.5 9H8l-1 5 4.5-7H8z"/>',
  seats: '<circle cx="8" cy="5" r="2.5"/><path d="M3.5 13.5c.6-2.4 2.3-3.5 4.5-3.5s3.9 1.1 4.5 3.5"/>',
  bags: '<rect x="2.5" y="5" width="11" height="8.5" rx="1.5"/><path d="M6 5V3h4v2M6 8v3M10 8v3"/>',
}
const specs = computed(() => [
  { i: 'class', k: c.value.car.class, v: className(car.value!.class).split(' · ')[0] },
  { i: 'year', k: c.value.car.year, v: String(car.value!.year) },
  { i: 'gear', k: c.value.car.transmission, v: car.value!.transmission[lang.value] },
  { i: 'fuel', k: c.value.car.fuel, v: car.value!.fuel[lang.value] },
  { i: 'seats', k: c.value.car.seats, v: String(car.value!.seats) },
  { i: 'bags', k: c.value.car.bags, v: String(car.value!.bags) },
])

// Same class first, then the closest price — always four cards.
const similar = computed(() => {
  const me = car.value!
  const price = (f: typeof me) => f.priceFrom ?? 999
  return fleet
    .filter(f => f.slug !== me.slug)
    .sort((a, b) => Number(b.class === me.class) - Number(a.class === me.class) || Math.abs(price(a) - price(me)) - Math.abs(price(b) - price(me)))
    .slice(0, 4)
})

// Phone/tablet: a slim price bar once the price box has scrolled away. It steps aside while the form's
// send button or the footer is on screen, and while a field is focused (the keyboard is up).
const priceBox = ref<HTMLElement>()
const enquiry = ref<HTMLElement>()
const bar = ref(false)
const typing = ref(false)
let raf = 0
function check() {
  raf = 0
  if (!priceBox.value || !enquiry.value) return
  const vh = window.innerHeight
  const send = enquiry.value.querySelector('button[type=submit]')?.getBoundingClientRect()
  const sendVisible = !!send && send.top < vh && send.bottom > 0
  const footerTop = document.querySelector('body footer')?.getBoundingClientRect().top ?? Infinity
  bar.value = priceBox.value.getBoundingClientRect().bottom < 0 && !sendVisible && footerTop > vh && !typing.value
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input, select, textarea')
const onFocusIn = (e: FocusEvent) => { if (isField(e.target)) { typing.value = true; check() } }
const onFocusOut = () => { typing.value = false; onScroll() }
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  check()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
})
</script>

<template>
  <div v-if="car" class="wrap pt-[clamp(16px,3vw,32px)]">
    <nav :aria-label="c.car.breadcrumb" class="text-[0.875rem] text-ink-muted">
      <ol class="flex flex-wrap items-center gap-x-2">
        <li><NuxtLink :to="lp('flota')" class="inline-flex min-h-11 items-center hover:text-ink">{{ c.car.back }}</NuxtLink></li>
        <li aria-hidden="true">/</li>
        <li><NuxtLink :to="lp({ name: 'flota', query: { klasa: car.class } })" class="inline-flex min-h-11 items-center hover:text-ink">{{ className(car.class) }}</NuxtLink></li>
        <li aria-hidden="true" class="hidden sm:block">/</li>
        <li class="hidden text-ink sm:block" aria-current="page">{{ name }}</li>
      </ol>
    </nav>

    <div class="mt-1 grid gap-3 lg:grid-cols-12 lg:items-start">
      <!-- Stage -->
      <div class="flex flex-col rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3.5vw,44px)] lg:col-span-8">
        <p class="label-caps">{{ className(car.class) }} · {{ car.year }}</p>
        <h1 class="mt-2 text-step-4">{{ name }}</h1>
        <CarImage :slug="car.slug" :alt="name" eager sizes="(min-width: 1024px) 60vw, 95vw" class="-mx-[2%] mt-[clamp(8px,3vw,32px)]" />
        <dl class="mt-[clamp(8px,2.5vw,28px)] grid grid-cols-2 gap-y-5 border-t border-line pt-5 min-[360px]:grid-cols-3 sm:grid-cols-6">
          <div v-for="s in specs" :key="s.k" class="flex min-w-0 flex-col pr-2">
            <dt class="order-last text-[0.75rem] text-ink-muted">{{ s.k }}</dt>
            <dd class="min-w-0">
              <svg viewBox="0 0 16 16" class="size-4 text-ink-muted" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons[s.i]" />
              <span class="mt-2 block truncate text-[0.9375rem] tnum">{{ s.v }}</span>
            </dd>
          </div>
        </dl>
        <div class="mt-5 border-t border-line pt-2">
        <NuxtLink :to="lp('kako-funkcionise')" class="group inline-flex min-h-11 flex-wrap items-center gap-x-2 text-[0.875rem]">
          <svg viewBox="0 0 16 16" class="size-3.5 shrink-0 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          <span>{{ c.car.inspected }}</span>
          <span class="text-ink-muted underline decoration-line underline-offset-4 group-hover:text-ink group-hover:decoration-ink">{{ c.car.inspectedLink }} →</span>
        </NuxtLink>
        </div>
      </div>

      <!-- Price + equipment -->
      <aside class="flex flex-col gap-3 md:grid md:grid-cols-2 md:items-start lg:sticky lg:top-4 lg:col-span-4 lg:flex lg:items-stretch">
        <div ref="priceBox" class="rounded-[var(--radius-l)] bg-surface p-6 sm:p-7">
          <p class="text-[0.8125rem] text-ink-muted">{{ c.picks.from }}</p>
          <p class="mt-1 flex items-baseline gap-1.5 tnum">
            <span class="text-step-4 font-medium leading-none wide"><span class="tbd" :data-tbd="c.tbd">{{ eur(from) }}</span></span>
            <span class="text-ink-muted">{{ c.picks.perDay }}</span>
          </p>
          <p class="mt-6 text-[0.8125rem] text-ink-muted">{{ c.car.prices }}</p>
          <dl class="mt-1">
            <div v-for="(d, i) in c.termsPage.days" :key="d" class="flex items-baseline justify-between border-t border-line py-2.5">
              <dt class="text-[0.9375rem]">{{ d }}</dt>
              <dd class="font-medium tnum"><span class="tbd" :data-tbd="c.tbd">{{ eur(klass.prices[i]) }}</span></dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 border-y border-line py-2.5">
              <dt class="text-[0.9375rem]">{{ c.car.deposit }}</dt>
              <dd class="text-right text-[0.875rem]" :class="isLexus ? 'text-success' : 'text-ink-muted'" v-html="rich(isLexus ? c.car.depositLexus : c.car.depositOther)" />
            </div>
          </dl>
          <div class="mt-5 grid gap-2">
            <a href="#upit" class="btn btn-dark w-full">{{ c.next.cta }}</a>
            <a :href="waLink(c.car.message(name))" class="btn btn-light w-full">{{ c.nav.whatsapp }}</a>
          </div>
          <p class="mt-4 flex items-start gap-2 text-[0.8125rem] text-ink-muted">
            <svg viewBox="0 0 16 16" class="mt-0.5 size-3.5 shrink-0 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            {{ c.search.notes[0] }}
          </p>
        </div>

        <div v-if="equipment.length" class="rounded-[var(--radius-l)] border border-line p-6 sm:p-7">
          <h2 class="flex items-baseline justify-between gap-3 text-step-1 font-medium">{{ c.car.equipment }} <Rich :text="c.car.equipmentNote" class="text-[0.75rem] font-normal text-ink-muted" /></h2>
          <ul class="mt-3">
            <li v-for="e in equipment" :key="e.sr" class="border-t border-line py-2.5 text-[0.9375rem] first:border-0">{{ e[lang] }}</li>
          </ul>
        </div>
      </aside>
    </div>

    <!-- Included + enquiry -->
    <section id="upit" ref="enquiry" class="mt-[clamp(56px,7vw,96px)] grid scroll-mt-6 gap-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <h2 class="text-step-3">{{ c.car.inquire }}</h2>
        <p class="mt-3 max-w-[40ch] text-ink-muted">{{ c.contact.formText }}</p>
        <p class="mt-8 text-[0.8125rem] text-ink-muted">{{ c.car.included }}</p>
        <ul class="mt-2 border-t border-line text-[0.9375rem]">
          <li v-for="item in c.car.includedList" :key="item" class="flex items-start gap-2.5 border-b border-line py-2.5">
            <svg viewBox="0 0 16 16" class="mt-1 size-3.5 shrink-0 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <Rich :text="item" />
          </li>
        </ul>
      </div>
      <div class="lg:col-span-7 lg:col-start-6">
        <div class="mb-7 flex items-center gap-4 rounded-[var(--radius-m)] bg-surface p-3 pr-5">
          <CarImage :slug="car.slug" :alt="''" sizes="120px" class="w-24 shrink-0 sm:w-28" />
          <div class="min-w-0">
            <p class="truncate font-medium">{{ name }}</p>
            <p class="text-[0.8125rem] text-ink-muted tnum">{{ c.picks.from.toLowerCase() }} <span class="tbd" :data-tbd="c.tbd">{{ eur(from) }}</span> {{ c.picks.perDay }}</p>
          </div>
        </div>
        <InquiryForm :car="name" :preset-class="car.class" />
      </div>
    </section>

    <section class="pt-[var(--section)]">
      <SectionHead :title="c.car.similar">
        <NuxtLink :to="lp('flota')" class="btn btn-light">{{ c.picks.more }} →</NuxtLink>
      </SectionHead>
      <ul class="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0">
        <li v-for="s in similar" :key="s.slug" class="w-[80vw] max-w-[320px] shrink-0 snap-start xl:w-auto xl:max-w-none">
          <CarCard :car="s" />
        </li>
      </ul>
    </section>

    <Transition
      enter-active-class="transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]" enter-from-class="translate-y-full"
      leave-active-class="transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)]" leave-to-class="translate-y-full"
    >
      <div v-if="bar" class="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ground px-[var(--gutter)] pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <div class="flex items-center justify-between gap-4">
          <div class="min-w-0">
            <p class="truncate text-[0.8125rem] text-ink-muted">{{ name }}</p>
            <p class="tnum"><span class="text-step-1 font-medium">{{ eur(from) }}</span> <span class="text-[0.8125rem] text-ink-muted">{{ c.picks.perDay }}</span></p>
          </div>
          <a href="#upit" class="btn btn-dark shrink-0">{{ c.next.cta }}</a>
        </div>
      </div>
    </Transition>
  </div>
</template>
