<script setup lang="ts">
import { fleet } from '~/data/fleet'
import { currencies as rates } from '~/data/currency'

// Rental price calculator: car · pickup · return → days, tier, € per day, total, saving, deposit.
// Prices come from fleet.ts (`rates`, set by the client); the currency switch converts for display only.
// `car` fixes the vehicle (car page); `compact` stacks everything for a narrow column.
const props = withDefaults(defineProps<{ car?: string, compact?: boolean }>(), { car: undefined, compact: false })
const { c, lang, waLink, fmtDate } = useSite()
const { money, quote, tierLabel, tiers, deposit, priced } = usePrice()

const slug = ref(props.car ?? priced[0]?.slug ?? fleet[0]!.slug)
watch(() => props.car, v => { if (v) slug.value = v })
const car = computed(() => fleet.find(f => f.slug === slug.value)!)
const name = computed(() => `${car.value.brand} ${car.value.model}`)

const today = ref('')
const from = ref('')
const to = ref('')
const iso = (d: Date) => d.toISOString().slice(0, 10)
const addDays = (s: string, n: number) => { const d = new Date(`${s}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d) }
onMounted(() => {
  // Defaults set on the client only (SSR shows the "pick dates" state) — tomorrow, for a week.
  today.value = iso(new Date())
  from.value = addDays(today.value, 1)
  to.value = addDays(from.value, 7)
})
watch(from, (v) => { if (v && to.value && to.value <= v) to.value = addDays(v, 1) })

const days = computed(() => daysBetween(from.value, to.value))
const invalid = computed(() => !!from.value && !!to.value && Date.parse(to.value) < Date.parse(from.value))
const q = computed(() => quote(car.value, days.value))

const wa = computed(() => {
  if (!car.value.rates || !q.value) return waLink(c.value.car.message(name.value))
  return waLink(c.value.pricing.message(name.value, fmtDate(from.value), fmtDate(to.value), c.value.search.days(days.value), money(q.value.perDay), money(q.value.total)))
})
const rateNote = computed(() => c.value.pricing.rateNote(
  new Intl.NumberFormat(lang.value === 'en' ? 'en-GB' : 'sr-Latn-RS').format(rates.RSD.rate),
  new Intl.NumberFormat(lang.value === 'en' ? 'en-GB' : 'sr-Latn-RS').format(rates.USD.rate),
))

function openPicker(e: MouseEvent) {
  const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
  try { el.showPicker?.() } catch { /* native behaviour stays */ }
}
const field = 'block h-12 w-full min-w-0 appearance-none rounded-[var(--radius-s)] border-0 bg-ground px-3.5 text-step-0 font-medium leading-tight shadow-[inset_0_0_0_1px_var(--line)] outline-none transition-[box-shadow,background-color] duration-[var(--dur-fast)] hover:shadow-[inset_0_0_0_1px_var(--field-line)] focus:bg-surface focus:shadow-[inset_0_0_0_1.5px_var(--ink)]'
const label = 'mb-1.5 block text-[0.8125rem] font-semibold'
</script>

<template>
  <div class="calc overflow-hidden rounded-[var(--radius-l)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70" :class="compact ? '' : 'grid lg:grid-cols-[1.05fr_0.95fr]'">
    <!-- Inputs -->
    <div :class="compact ? 'p-5 sm:p-6' : 'p-[clamp(20px,3.5vw,40px)]'">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="flex items-center gap-2 text-[0.9375rem] font-semibold"><Icon name="currency-eur" class="size-5 text-accent-ink" />{{ compact ? c.pricing.table : c.pricing.eyebrow }}</p>
        <CurrencySwitch />
      </div>

      <div class="mt-5 grid gap-4" :class="compact ? '' : 'sm:grid-cols-2'">
        <label v-if="!props.car" class="sm:col-span-2">
          <span :class="label">{{ c.pricing.car }}</span>
          <span class="relative block">
            <select v-model="slug" :class="[field, 'pr-10']">
              <option v-for="f in fleet" :key="f.slug" :value="f.slug">{{ f.brand }} {{ f.model }}{{ f.rates ? '' : ` — ${c.pricing.onRequestShort}` }}</option>
            </select>
            <Icon name="caret-down" class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          </span>
        </label>
        <div class="grid grid-cols-2 gap-3" :class="compact ? '' : 'sm:col-span-2'">
          <label>
            <span :class="label">{{ c.pricing.from }}</span>
            <input v-model="from" type="date" :min="today || undefined" :class="[field, 'date']" @click="openPicker">
          </label>
          <label>
            <span :class="label">{{ c.pricing.to }}</span>
            <input v-model="to" type="date" :min="from || today || undefined" :class="[field, 'date']" @click="openPicker">
          </label>
        </div>
      </div>

      <!-- Tier ladder: the active tier lights up -->
      <div v-if="car.rates" class="mt-6">
        <p class="text-[0.8125rem] font-semibold">{{ c.pricing.tier }}</p>
        <ol class="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4" :class="compact ? 'sm:grid-cols-2' : ''">
          <li
            v-for="(t, i) in tiers" :key="i"
            class="tier rounded-[var(--radius-s)] px-3 py-2.5 ring-1 transition-[background-color,box-shadow,color] duration-[var(--dur-base)]"
            :class="q && q.tier === i ? 'bg-accent text-on-accent ring-accent' : 'bg-ground text-ink ring-line'"
          >
            <span class="block text-[0.75rem] font-medium" :class="q && q.tier === i ? 'opacity-80' : 'text-ink-muted'">{{ tierLabel(i) }}</span>
            <span class="tnum font-[family-name:var(--font-display)] text-step-1 font-bold">{{ money(car.rates[i]) }}</span>
          </li>
        </ol>
      </div>
      <p v-else class="mt-6 rounded-[var(--radius-s)] bg-accent-soft px-4 py-3 text-[0.9375rem]">{{ c.pricing.onRequest }}</p>
    </div>

    <!-- Result -->
    <div class="on-field bg-field text-on-field" :class="compact ? 'p-5 sm:p-6' : 'flex flex-col justify-between p-[clamp(20px,3.5vw,40px)]'" aria-live="polite">
      <div v-if="!compact" class="flex items-center gap-4">
        <CarImage :slug="car.slug" alt="" sizes="160px" class="w-32 shrink-0 sm:w-40" />
        <div class="min-w-0">
          <p class="text-step-1 font-semibold leading-tight">{{ name }}</p>
          <p class="mt-1 text-[0.875rem] capitalize text-muted-on-field">{{ car.transmission[lang] }} · {{ car.fuel[lang] }} · {{ car.seats }} <Icon name="users" class="inline size-4 align-[-2px]" /></p>
        </div>
      </div>

      <div :class="compact ? '' : 'mt-8'">
        <template v-if="car.rates && q">
          <dl class="grid grid-cols-2 gap-4 border-b border-line-on-field pb-5">
            <div>
              <dt class="text-[0.8125rem] text-muted-on-field">{{ c.pricing.days }}</dt>
              <dd class="mt-1 text-step-1 font-semibold tnum">{{ c.search.days(days) }}</dd>
            </div>
            <div>
              <dt class="text-[0.8125rem] text-muted-on-field">{{ c.pricing.perDay }}</dt>
              <dd class="mt-1 text-step-1 font-semibold tnum">{{ money(q.perDay) }}</dd>
            </div>
          </dl>
          <div class="pt-5">
            <p class="text-[0.8125rem] text-muted-on-field">{{ c.pricing.total }}</p>
            <Transition name="num" mode="out-in">
              <p :key="`${q.total}-${money(1)}`" class="tnum mt-1 font-[family-name:var(--font-display)] text-[clamp(2.5rem,1.8rem+2.6vw,3.75rem)] font-bold leading-none text-accent">{{ money(q.total) }}</p>
            </Transition>
            <p v-if="q.saving > 0" class="mt-3 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-[0.8125rem] font-medium text-accent">
              <Icon name="hand-coins" class="size-4" />{{ c.pricing.saving }}: {{ money(q.saving) }}
            </p>
          </div>
        </template>
        <p v-else-if="car.rates" class="text-[0.9375rem] text-muted-on-field">{{ invalid ? c.pricing.invalid : c.pricing.pick }}</p>
        <p v-else class="text-[0.9375rem] text-muted-on-field">{{ c.pricing.onRequest }}</p>

        <p class="mt-5 flex items-baseline justify-between gap-4 border-t border-line-on-field pt-4 text-[0.9375rem]">
          <span>{{ c.pricing.deposit }}</span>
          <span class="text-right"><span class="font-semibold">{{ c.pricing.depositValue }} {{ money(deposit) }}</span> <span class="text-[0.8125rem] text-muted-on-field">· {{ c.pricing.depositNote }}</span></span>
        </p>
      </div>

      <div class="mt-6">
        <a :href="wa" class="btn btn-accent group min-h-12 w-full text-[1rem]">
          <Icon name="whatsapp-logo" class="size-5" />{{ car.rates ? c.pricing.cta : c.pricing.ctaAsk }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
        </a>
        <p class="mt-3 text-[0.75rem] leading-snug text-muted-on-field">{{ rateNote }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.date { cursor: pointer; }
.date::-webkit-calendar-picker-indicator { opacity: .55; cursor: pointer; }
@media (prefers-reduced-motion: no-preference) {
  .num-enter-active, .num-leave-active { transition: opacity 160ms var(--ease-out), transform 220ms var(--ease-out); }
  .num-enter-from { opacity: 0; transform: translateY(8px); }
  .num-leave-to { opacity: 0; transform: translateY(-8px); }
  .tier { transition-property: background-color, box-shadow, color, transform; }
}
</style>
