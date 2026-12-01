<script setup lang="ts">
import { fleet, highlights } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

definePageMeta({ i18n: { paths: { en: '/fleet/[slug]' } } })
const route = useRoute()
const { c, lp, lang, className, rich, waLink, eur } = useSite()
const car = computed(() => fleet.find(f => f.slug === route.params.slug))
if (!car.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })

const name = computed(() => `${car.value!.brand} ${car.value!.model}`)
usePageSeo({ title: name.value, description: `${name.value} — ${className(car.value!.class)}. ${c.value.meta.description}` })

const from = computed(() => car.value!.priceFrom)
const equipment = computed(() => highlights[car.value!.slug] ?? [])

const specs = computed<{ i: IconName, k: string, v: string }[]>(() => [
  { i: 'gear-six', k: c.value.car.transmission, v: car.value!.transmission[lang.value] },
  { i: 'gas-pump', k: c.value.car.fuel, v: car.value!.fuel[lang.value] },
  { i: 'users', k: c.value.car.seats, v: String(car.value!.seats) },
  { i: 'suitcase-rolling', k: c.value.car.bags, v: String(car.value!.bags) },
  { i: 'calendar-check', k: c.value.car.year, v: String(car.value!.year) },
  { i: 'paint-bucket', k: c.value.car.color, v: car.value!.color[lang.value] },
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
  bar.value = priceBox.value.getBoundingClientRect().bottom < 76 && !sendVisible && footerTop > vh && !typing.value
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
  <div v-if="car" class="pb-[clamp(64px,8vw,112px)]">
    <!-- Stage: graphite, the car on a brass glow -->
    <section class="on-field relative isolate overflow-hidden bg-field text-on-field">
      <div class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-line-on-field" aria-hidden="true" />
      <div class="wrap pb-[clamp(32px,5vw,64px)] pt-[clamp(16px,2.5vw,28px)]">
        <nav :aria-label="c.car.breadcrumb" class="text-[0.8125rem] text-muted-on-field">
          <ol class="flex flex-wrap items-center gap-x-1.5">
            <li><NuxtLink :to="lp('index')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-accent">{{ c.nav.home }}</NuxtLink></li>
            <li class="inline-flex items-center gap-1.5">
              <Icon name="caret-down" class="size-3 -rotate-90 opacity-60" />
              <NuxtLink :to="lp('flota')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-accent">{{ c.car.back }}</NuxtLink>
            </li>
            <li class="inline-flex items-center gap-1.5">
              <Icon name="caret-down" class="size-3 -rotate-90 opacity-60" />
              <NuxtLink :to="lp({ name: 'flota', query: { klasa: car.class } })" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-accent">{{ className(car.class) }}</NuxtLink>
            </li>
            <li class="hidden items-center gap-1.5 text-on-field sm:inline-flex" aria-current="page">
              <Icon name="caret-down" class="size-3 -rotate-90 opacity-60" />{{ name }}
            </li>
          </ol>
        </nav>

        <div class="mt-2 grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
          <div class="page-in lg:col-span-5" style="--d: 60ms">
            <p class="eyebrow">{{ className(car.class) }} · <span class="tnum">{{ car.year }}</span></p>
            <h1 class="mt-3 text-step-4 uppercase leading-[0.98]">{{ car.brand }} <span class="block text-accent">{{ car.model }}</span></h1>
            <ul class="mt-6 flex flex-wrap gap-2 text-[0.875rem]">
              <li v-for="s in specs.slice(0, 3)" :key="s.i" class="inline-flex items-center gap-2 rounded-[8px] bg-field-2 px-3 py-1.5 ring-1 ring-line-on-field">
                <Icon :name="s.i" class="size-4 text-accent" /><span class="capitalize">{{ s.v }}</span>
              </li>
            </ul>
            <p v-if="from" class="mt-7 flex flex-wrap items-baseline gap-x-2">
              <span class="text-[0.875rem] text-muted-on-field">{{ c.home.from }}</span>
              <span class="tnum font-[family-name:var(--font-display)] text-step-4 font-bold leading-none text-accent">{{ eur(from) }}</span>
              <span class="text-muted-on-field">{{ c.home.perDay }}</span>
              <span class="text-[0.8125rem] text-muted-on-field">({{ c.pricing.fromNote }})</span>
            </p>
            <p v-else class="mt-7 font-[family-name:var(--font-display)] text-step-3 font-bold uppercase text-accent">{{ c.pricing.onRequestShort }}</p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a href="#upit" class="btn btn-accent group min-h-12 px-6">{{ c.next.cta }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></a>
              <a :href="waLink(c.car.message(name))" class="btn min-h-12 bg-on-field/10 px-6 ring-1 ring-on-field/20 hover:bg-on-field/15"><Icon name="whatsapp-logo" class="size-5 text-accent" />{{ c.nav.whatsapp }}</a>
            </div>
          </div>
          <div class="relative -order-1 lg:order-none lg:col-span-7">
            <div class="absolute inset-[-6%] rounded-full bg-[radial-gradient(circle_at_50%_58%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_62%)]" aria-hidden="true" />
            <div class="stage-car relative">
              <CarImage :slug="car.slug" :alt="name" eager sizes="(min-width: 1024px) 55vw, 95vw" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="wrap pt-[clamp(32px,5vw,56px)]">
      <div class="grid gap-4 lg:grid-cols-12 lg:items-start">
        <div class="grid gap-4 lg:col-span-8">
          <!-- Specs -->
          <section class="rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3vw,32px)] shadow-[var(--shadow-1)] ring-1 ring-line/70">
            <h2 class="text-step-2 font-semibold uppercase">{{ c.car.specs }}</h2>
            <dl class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div v-for="s in specs" :key="s.i" class="flex items-center gap-3 rounded-[var(--radius-s)] bg-ground p-3">
                <span class="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon :name="s.i" class="size-6" /></span>
                <div class="min-w-0">
                  <dt class="text-[0.75rem] text-ink-muted">{{ s.k }}</dt>
                  <dd class="truncate font-semibold capitalize tnum">{{ s.v }}</dd>
                </div>
              </div>
            </dl>
            <NuxtLink :to="lp('kako-funkcionise')" class="group mt-5 inline-flex min-h-11 flex-wrap items-center gap-x-2 border-t border-line pt-4 text-[0.9375rem]">
              <Icon name="seal-check" class="size-5 shrink-0 text-accent-ink" />
              <span class="font-medium">{{ c.car.inspected }}</span>
              <span class="inline-flex items-center gap-1 text-accent-ink underline decoration-accent/50 underline-offset-4 group-hover:decoration-accent-ink">{{ c.car.inspectedLink }}<Icon name="arrow-right" class="size-3.5" /></span>
            </NuxtLink>
          </section>

          <!-- Equipment + included -->
          <div class="grid gap-4 md:grid-cols-2">
            <section v-if="equipment.length" class="rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3vw,28px)] shadow-[var(--shadow-1)] ring-1 ring-line/70">
              <h2 class="flex items-baseline justify-between gap-3 text-step-1 font-semibold">{{ c.car.equipment }} <Rich :text="c.car.equipmentNote" class="text-[0.75rem] font-normal text-ink-muted" /></h2>
              <ul class="mt-3">
                <li v-for="e in equipment" :key="e.sr" class="flex items-center gap-2.5 border-t border-line py-2.5 text-[0.9375rem] first:border-0">
                  <Icon name="check" class="size-4 shrink-0 text-accent-ink" />{{ e[lang] }}
                </li>
              </ul>
            </section>
            <section class="rounded-[var(--radius-l)] bg-surface p-[clamp(20px,3vw,28px)] shadow-[var(--shadow-1)] ring-1 ring-line/70" :class="equipment.length ? '' : 'md:col-span-2'">
              <h2 class="text-step-1 font-semibold">{{ c.car.included }}</h2>
              <ul class="mt-3">
                <li v-for="item in c.car.includedList" :key="item" class="flex items-center gap-2.5 border-t border-line py-2.5 text-[0.9375rem] first:border-0">
                  <Icon name="check-circle" class="size-5 shrink-0 text-success" /><Rich :text="item" />
                </li>
              </ul>
            </section>
          </div>
        </div>

        <!-- Price box -->
        <aside class="lg:sticky lg:top-[96px] lg:col-span-4">
          <div ref="priceBox">
            <PriceCalculator :car="car.slug" compact />
            <a href="#upit" class="btn btn-light mt-3 w-full">{{ c.next.cta }}<Icon name="arrow-right" class="size-4" /></a>
          </div>
        </aside>
      </div>

      <!-- Enquiry -->
      <section id="upit" ref="enquiry" class="mt-[clamp(56px,7vw,96px)] scroll-mt-[96px] rounded-[var(--radius-l)] bg-surface p-[clamp(20px,4vw,48px)] shadow-[var(--shadow-1)] ring-1 ring-line/70">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <p class="eyebrow">{{ c.nav.enquire }}</p>
            <h2 class="mt-3 text-step-3 uppercase">{{ c.car.inquire }}</h2>
            <p class="mt-3 max-w-[40ch] text-ink-muted">{{ c.contact.formText }}</p>
            <div class="mt-7 flex items-center gap-4 rounded-[var(--radius-m)] bg-[radial-gradient(120%_80%_at_50%_100%,var(--accent-soft),var(--ground)_70%)] p-3 pr-5">
              <CarImage :slug="car.slug" alt="" sizes="120px" class="w-24 shrink-0 sm:w-28" />
              <div class="min-w-0">
                <p class="truncate font-semibold">{{ name }}</p>
                <p class="text-[0.8125rem] text-ink-muted tnum"><template v-if="from">{{ c.home.from }} {{ eur(from) }} {{ c.home.perDay }}</template><template v-else>{{ c.pricing.onRequestShort }}</template></p>
              </div>
            </div>
          </div>
          <div class="lg:col-span-7 lg:col-start-6">
            <InquiryForm :car="name" :preset-class="car.class" />
          </div>
        </div>
      </section>

      <!-- Similar -->
      <section class="pt-[var(--section)]">
        <SectionHead :eyebrow="className(car.class)" :title="c.car.similar">
          <NuxtLink :to="lp('flota')" class="btn btn-light group">{{ c.picks.more }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" /></NuxtLink>
        </SectionHead>
        <ul class="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-3 pt-1 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          <li v-for="s in similar" :key="s.slug" class="w-[78vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
            <OfferCard :car="s" />
          </li>
        </ul>
      </section>
    </div>

    <Transition
      enter-active-class="transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]" enter-from-class="translate-y-full"
      leave-active-class="transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)]" leave-to-class="translate-y-full"
    >
      <div v-if="bar" class="on-field fixed inset-x-0 bottom-0 z-30 border-t border-line-on-field bg-field px-[var(--gutter)] pb-[max(12px,env(safe-area-inset-bottom))] pt-3 text-on-field lg:hidden">
        <div class="flex items-center justify-between gap-4 pr-14 sm:pr-0">
          <div class="min-w-0">
            <p class="truncate text-[0.8125rem] text-muted-on-field">{{ name }}</p>
            <p class="tnum"><template v-if="from"><span class="text-[0.8125rem] text-muted-on-field">{{ c.home.from }} </span><span class="font-[family-name:var(--font-display)] text-step-1 font-bold text-accent">{{ eur(from) }}</span> <span class="text-[0.8125rem] text-muted-on-field">{{ c.home.perDay }}</span></template><span v-else class="font-semibold text-accent">{{ c.pricing.onRequestShort }}</span></p>
          </div>
          <a href="#upit" class="btn btn-accent shrink-0">{{ c.next.cta }}</a>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .page-in { animation: page-rise 800ms var(--ease-out) both; animation-delay: var(--d, 0ms); }
  .stage-car { animation: car-in 1100ms var(--ease-out) both; }
}
@keyframes page-rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes car-in { from { opacity: 0; transform: translateX(18%); } }
</style>
