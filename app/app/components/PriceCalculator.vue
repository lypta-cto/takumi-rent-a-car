<script setup lang="ts">
import { fleet } from '~/data/fleet'
import { currencies as rates } from '~/data/currency'

// Rental price calculator, plain booking-form style: car · pickup · return, the daily price list
// (current row marked) and a short receipt: days × price per day = total, deposit, WhatsApp.
// Prices come from fleet.ts (`rates`, set by the client); the currency switch converts for display only.
// `car` fixes the vehicle (car page); `compact` stacks everything for a narrow column.
const props = withDefaults(defineProps<{ car?: string, compact?: boolean }>(), { car: undefined, compact: false })
const { c, lang, waLink, fmtDate } = useSite()
const { money, quote, tierLabel, tiers, deposit, priced, currency } = usePrice()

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

// RSD / USD are rounded per day first, so "days × per day = total" also adds up in those currencies
// (rounding the converted total separately could be off by a few dinars / a dollar). EUR is unchanged.
const perDayUnit = (eur: number) => {
  const r = rates[currency.value].rate
  const step = currency.value === 'RSD' ? 10 : 1
  return Math.round(eur * r / step) * step / r
}
const shown = computed(() => {
  if (!car.value.rates || !q.value) return null
  const n = days.value
  return {
    perDay: money(q.value.perDay),
    total: money(perDayUnit(q.value.perDay) * n),
    saving: money((perDayUnit(car.value.rates[0]) - perDayUnit(q.value.perDay)) * n),
  }
})

const wa = computed(() => {
  if (!car.value.rates || !q.value || !shown.value) return waLink(c.value.car.message(name.value))
  return waLink(c.value.pricing.message(name.value, fmtDate(from.value), fmtDate(to.value), c.value.search.days(days.value), shown.value.perDay, shown.value.total))
})
// Availability from the owner's dashboard: which cars are taken in the picked range. Fails quietly (no line shown).
const busy = ref<string[] | null>(null)
let availTimer: ReturnType<typeof setTimeout> | undefined
watch([from, to], ([f, t]) => {
  clearTimeout(availTimer)
  busy.value = null
  if (!f || !t || t < f) return
  availTimer = setTimeout(async () => {
    try { busy.value = (await $fetch<{ busy: string[] }>('/api/availability', { query: { from: f, to: t } })).busy }
    catch { busy.value = null }
  }, 250)
})
const taken = computed(() => busy.value?.includes(slug.value) ?? false)

// Clicking "book on WhatsApp" also logs the enquiry for the dashboard (fire-and-forget).
function logEnquiry() {
  if (!from.value || !to.value || invalid.value) return
  const body = JSON.stringify({ source: 'calculator', car: slug.value, from: from.value, to: to.value, lang: lang.value })
  try {
    if (!navigator.sendBeacon?.('/api/inquiries', new Blob([body], { type: 'application/json' })))
      fetch('/api/inquiries', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {})
  }
  catch { /* never block WhatsApp */ }
}

const rateNote = computed(() => c.value.pricing.rateNote(
  new Intl.NumberFormat(lang.value === 'en' ? 'en-GB' : 'sr-Latn-RS').format(rates.RSD.rate),
  new Intl.NumberFormat(lang.value === 'en' ? 'en-GB' : 'sr-Latn-RS').format(rates.USD.rate),
))

function openPicker(e: MouseEvent) {
  const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
  try { el.showPicker?.() } catch { /* native behaviour stays */ }
}
const field = 'block h-12 w-full min-w-0 appearance-none rounded-[var(--radius-s)] border border-line bg-surface px-3.5 text-step-0 leading-tight outline-none transition-[border-color,box-shadow] duration-[var(--dur-fast)] hover:border-field-line focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)]'
const label = 'mb-1.5 block text-[0.8125rem] font-medium text-ink-muted'
</script>

<template>
  <div class="rounded-[var(--radius-m)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70">
    <!-- 1. Car and dates -->
    <div class="grid gap-3 border-b border-line" :class="compact ? 'p-5' : 'p-[clamp(18px,3vw,32px)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-4'">
      <label v-if="!props.car">
        <span :class="label">{{ c.pricing.car }}</span>
        <span class="relative block">
          <select v-model="slug" :class="[field, 'pr-10 font-medium']">
            <option v-for="f in fleet" :key="f.slug" :value="f.slug">{{ f.brand }} {{ f.model }}{{ busy?.includes(f.slug) ? ` — ${c.pricing.busyShort}` : (f.rates ? '' : ` — ${c.pricing.onRequestShort}`) }}</option>
          </select>
          <Icon name="caret-down" class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
        </span>
      </label>
      <div class="grid gap-3 min-[360px]:grid-cols-2" :class="compact ? '' : 'md:contents'">
        <label>
          <span :class="label">{{ c.pricing.from }}</span>
          <input v-model="from" type="date" :min="today || undefined" :class="[field, 'date']" @click="openPicker">
        </label>
        <label>
          <span :class="label">{{ c.pricing.to }}</span>
          <input v-model="to" type="date" :min="from || today || undefined" :aria-invalid="invalid || undefined" :class="[field, 'date', invalid ? 'border-danger!' : '']" @click="openPicker">
        </label>
      </div>
      <p v-if="busy" class="flex items-start gap-2 text-[0.875rem]" :class="[compact ? '' : 'md:col-span-3', taken ? 'text-danger' : 'text-success']" role="status">
        <Icon :name="taken ? 'calendar-x' : 'check-circle'" class="mt-0.5 size-4 shrink-0" />{{ taken ? c.pricing.busy : c.pricing.free }}
      </p>
    </div>

    <div :class="compact ? '' : 'grid md:grid-cols-2'">
      <!-- 2. Daily price list; the row that applies is marked -->
      <div :class="compact ? 'px-5 pt-5' : 'p-[clamp(18px,3vw,32px)] md:border-r md:border-line'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-semibold">{{ c.pricing.perDay }}</p>
          <CurrencySwitch />
        </div>
        <table v-if="car.rates" class="mt-3 w-full text-[0.9375rem]">
          <caption class="sr-only">{{ c.pricing.table }} — {{ name }}</caption>
          <tbody>
            <tr v-for="(t, i) in tiers" :key="i" class="border-b border-line last:border-0" :class="q && q.tier === i ? 'bg-ground font-semibold text-ink' : 'text-ink-muted'" :aria-current="q && q.tier === i ? 'true' : undefined">
              <th scope="row" class="py-2.5 pl-3 text-left" :class="q && q.tier === i ? 'font-semibold shadow-[inset_3px_0_0_var(--accent)]' : 'font-normal'">{{ tierLabel(i) }}</th>
              <td class="py-2.5 pr-3 text-right tnum">{{ money(car.rates[i]) }}</td>
            </tr>
          </tbody>
        </table>
        <p v-else class="mt-3 text-[0.9375rem] text-ink-muted">{{ c.pricing.onRequest }}</p>
      </div>

      <!-- 3. Receipt + action -->
      <div :class="compact ? 'p-5' : 'flex flex-col p-[clamp(18px,3vw,32px)]'" aria-live="polite">
        <template v-if="car.rates && q && shown">
          <dl class="grid gap-2 text-[0.9375rem]">
            <div class="flex justify-between gap-4">
              <dt class="text-ink-muted">{{ c.search.days(days) }} × {{ shown.perDay }}</dt>
              <dd class="tnum">{{ shown.total }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-ink-muted">{{ c.pricing.deposit }} <span class="text-[0.8125rem]">({{ c.pricing.depositNote }})</span></dt>
              <dd class="shrink-0 tnum">{{ c.pricing.depositValue }} {{ money(deposit) }}</dd>
            </div>
          </dl>
          <div class="mt-4 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
            <p class="font-semibold">{{ c.pricing.total }}</p>
            <p class="tnum font-[family-name:var(--font-display)] text-step-2 font-semibold leading-none">{{ shown.total }}</p>
          </div>
          <p v-if="q.saving > 0" class="mt-2 text-right text-[0.8125rem] text-ink-muted">{{ c.pricing.saving }}: <span class="tnum text-accent-ink">{{ shown.saving }}</span></p>
        </template>
        <p v-else-if="car.rates" class="text-[0.9375rem]" :class="invalid ? 'text-danger' : 'text-ink-muted'">{{ invalid ? c.pricing.invalid : c.pricing.pick }}</p>
        <p v-else class="flex justify-between gap-4 text-[0.9375rem]">
          <span class="text-ink-muted">{{ c.pricing.deposit }}</span><span class="tnum">{{ c.pricing.depositValue }} {{ money(deposit) }}</span>
        </p>

        <div :class="compact ? 'mt-5' : 'mt-6 md:mt-auto md:pt-6'">
          <a :href="wa" @click="logEnquiry" class="btn btn-accent min-h-12 w-full px-3 text-[0.875rem] min-[360px]:px-4 min-[360px]:text-[0.9375rem] min-[400px]:text-[1rem]">
            <Icon name="whatsapp-logo" class="size-5" />{{ car.rates ? c.pricing.cta : c.pricing.ctaAsk }}
          </a>
          <p class="mt-3 text-[0.75rem] leading-snug text-ink-muted">{{ rateNote }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.date { cursor: pointer; }
.date::-webkit-calendar-picker-indicator { opacity: .55; cursor: pointer; }
</style>
