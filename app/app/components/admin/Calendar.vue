<script setup lang="ts">
import type { Booking } from '~/composables/useAdmin'

// Availability board: one row per car, one column per day (4 weeks). Bars = rentals / service / blocked.
// Click a bar to edit it, an empty day to add a period for that car. Below: today's handovers and the agenda.
const emit = defineEmits<{ edit: [b: Booking], add: [b: Partial<Booking>] }>()
const props = defineProps<{ reload: number }>()
const { api } = useAdminApi()

const SPAN = 28
const today = todayIso()
// Start on the Monday of this week, two weeks at a time.
const monday = (iso: string) => { const d = new Date(`${iso}T00:00:00Z`).getUTCDay(); return addDays(iso, -((d + 6) % 7)) }
const start = ref(monday(today))
const end = computed(() => addDays(start.value, SPAN - 1))
const days = computed(() => Array.from({ length: SPAN }, (_, i) => addDays(start.value, i)))
const wd = new Intl.DateTimeFormat('sr-Latn-RS', { weekday: 'short', timeZone: 'UTC' })
const dayHead = (iso: string) => ({ w: wd.format(new Date(`${iso}T00:00:00Z`)), n: new Date(`${iso}T00:00:00Z`).getUTCDate() })
const isWeekend = (iso: string) => [0, 6].includes(new Date(`${iso}T00:00:00Z`).getUTCDay())

const bookings = ref<Booking[]>([])
const agenda = ref<Booking[]>([])
const loading = ref(false)
const loaded = ref(false)
const failed = ref(false)

// Paging quickly starts several loads; only the latest one may write the board.
let seq = 0
async function load() {
  const my = ++seq
  loading.value = true; failed.value = false
  try {
    const [grid, next] = await Promise.all([
      api<Booking[]>('/api/admin/bookings', { query: { from: start.value, to: end.value } }),
      api<Booking[]>('/api/admin/bookings', { query: { from: today, to: addDays(today, 60) } }),
    ])
    if (my !== seq) return
    bookings.value = grid
    agenda.value = next
    loaded.value = true
  }
  catch { if (my === seq) failed.value = true }
  finally { if (my === seq) loading.value = false }
}
watch([start, () => props.reload], load, { immediate: true })

function bars(slug: string) {
  return bookings.value
    .filter(b => b.car_slug === slug)
    .map((b) => {
      const s = Math.max(0, diffDays(start.value, b.date_from))
      const e = Math.min(SPAN - 1, diffDays(start.value, b.date_to))
      return { b, col: `${s + 1} / ${e + 2}`, cutL: b.date_from < start.value, cutR: b.date_to > end.value }
    })
}

const barClass: Record<string, string> = {
  booking: 'bg-field text-on-field',
  service: 'bg-accent text-on-accent',
  blocked: 'blocked bg-line text-ink',
}

const pickups = computed(() => agenda.value.filter(b => b.date_from === today && b.kind === 'booking'))
const returns = computed(() => agenda.value.filter(b => b.date_to === today && b.kind === 'booking'))
const freeToday = computed(() => adminCars.filter(c => !agenda.value.some(b => b.car_slug === c.slug && b.date_from <= today && b.date_to >= today)).length)
const upcoming = computed(() => agenda.value.filter(b => b.date_to >= today).slice(0, 40))
const who = (b: Booking) => (b.kind === 'booking' ? [b.name || '—', b.phone].filter(Boolean).join(' · ') : kindLabel[b.kind])
const range = computed(() => `${fmtShort(start.value)} – ${fmtShort(end.value)}`)
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-6">
    <!-- Today -->
    <dl class="grid grid-cols-3 gap-2 sm:gap-3">
      <div v-for="s in [{ k: 'Preuzimanja danas', v: pickups.length }, { k: 'Vraćanja danas', v: returns.length }, { k: 'Slobodno danas', v: `${freeToday} / ${adminCars.length}` }]" :key="s.k" class="rounded-[var(--radius-m)] bg-surface p-3 ring-1 ring-line/70 sm:p-4">
        <dt class="text-[0.75rem] text-ink-muted sm:text-[0.8125rem]">{{ s.k }}</dt>
        <dd class="mt-1 text-step-1 font-semibold tnum">{{ loaded ? s.v : '–' }}</dd>
      </div>
    </dl>

    <!-- Board -->
    <section class="rounded-[var(--radius-m)] bg-surface ring-1 ring-line/70">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3 sm:p-4">
        <div class="flex items-center gap-1">
          <button type="button" class="nav-btn" aria-label="Dve nedelje ranije" @click="start = addDays(start, -14)"><Icon name="arrow-left" class="size-4" /></button>
          <button type="button" class="nav-btn px-3 text-[0.875rem] font-semibold" @click="start = monday(today)">Danas</button>
          <button type="button" class="nav-btn" aria-label="Dve nedelje kasnije" @click="start = addDays(start, 14)"><Icon name="arrow-right" class="size-4" /></button>
          <span class="ml-2 text-[0.9375rem] font-semibold tnum">{{ range }}</span>
        </div>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-ink-muted">
          <span class="inline-flex items-center gap-1.5"><span class="size-3 rounded-[3px] bg-field" />Rezervacija</span>
          <span class="inline-flex items-center gap-1.5"><span class="size-3 rounded-[3px] bg-accent" />Servis</span>
          <span class="inline-flex items-center gap-1.5"><span class="blocked size-3 rounded-[3px] bg-line" />Blokirano</span>
        </div>
      </div>

      <div class="overflow-x-auto" :class="{ 'opacity-60': loading }">
        <div class="board min-w-[940px] sm:min-w-[980px]">
          <!-- Day header -->
          <div class="row border-b border-line">
            <div class="car sticky left-0 z-10 bg-surface" />
            <div class="days">
              <div v-for="d in days" :key="d" class="py-2 text-center text-[0.75rem] leading-tight" :class="[isWeekend(d) ? 'bg-ground' : '', d === today ? 'font-bold text-accent-ink' : 'text-ink-muted']">
                {{ dayHead(d).w }}<br><span class="tnum text-[0.875rem] font-semibold" :class="d === today ? '' : 'text-ink'">{{ dayHead(d).n }}</span>
              </div>
            </div>
          </div>
          <!-- Car rows -->
          <div v-for="car in adminCars" :key="car.slug" class="row border-b border-line last:border-0">
            <div class="car sticky left-0 z-10 flex flex-col justify-center bg-surface px-2.5 py-1.5 sm:px-3 sm:py-2">
              <span class="line-clamp-2 text-[0.8125rem] font-semibold leading-tight sm:truncate sm:text-[0.875rem] sm:leading-normal">{{ car.name }}</span>
              <span class="hidden text-[0.75rem] text-ink-muted sm:block">{{ car.year }}</span>
            </div>
            <div class="days">
              <button
                v-for="(d, i) in days" :key="d" type="button" :style="{ gridColumn: `${i + 1}`, gridRow: 1 }"
                class="cell h-14 border-l border-line/60" :class="[isWeekend(d) ? 'bg-ground/70' : '', d === today ? 'today' : '']"
                :aria-label="`Dodaj termin: ${car.name}, ${fmtWeek(d)}`"
                @click="emit('add', { car_slug: car.slug, date_from: d, date_to: addDays(d, 2) })"
              />
              <button
                v-for="x in bars(car.slug)" :key="x.b.id" type="button" :style="{ gridColumn: x.col, gridRow: 1 }"
                class="bar z-[1] mx-[2px] my-2.5 flex min-w-0 items-center overflow-hidden px-2 text-left text-[0.75rem] font-semibold"
                :class="[barClass[x.b.kind], x.cutL ? 'rounded-l-none' : 'rounded-l-[6px]', x.cutR ? 'rounded-r-none' : 'rounded-r-[6px]']"
                :title="`${kindLabel[x.b.kind]} · ${fmtShort(x.b.date_from)}–${fmtShort(x.b.date_to)}${x.b.name ? ` · ${x.b.name}` : ''}`"
                @click="emit('edit', x.b)"
              >
                <span class="truncate">{{ x.b.kind === 'booking' ? (x.b.name || 'Rezervacija') : kindLabel[x.b.kind] }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <p v-if="failed" class="border-t border-line p-4 text-[0.875rem] text-danger" role="alert">
        Podaci nisu učitani. Proverite internet vezu.
        <button type="button" class="ml-1 min-h-11 font-semibold underline underline-offset-4" @click="load">Pokušaj ponovo</button>
      </p>
      <p class="border-t border-line px-4 py-3 text-[0.8125rem] text-ink-muted">Kliknite na prazan dan da dodate termin za to vozilo, ili na traku da je izmenite.</p>
    </section>

    <!-- Agenda -->
    <section>
      <h2 class="text-step-1 font-semibold">Narednih 60 dana</h2>
      <ul v-if="upcoming.length" class="mt-3 divide-y divide-line rounded-[var(--radius-m)] bg-surface ring-1 ring-line/70">
        <li v-for="b in upcoming" :key="b.id">
          <button type="button" class="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-4 py-3 text-left hover:bg-ground sm:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)_auto]" @click="emit('edit', b)">
            <span class="text-[0.875rem] font-semibold tnum">{{ fmtShort(b.date_from) }} – {{ fmtShort(b.date_to) }}</span>
            <span class="text-right text-[0.875rem] tnum sm:order-last">{{ b.kind === 'booking' ? fmtEur(b.price_total) : '' }}</span>
            <span class="col-span-2 text-[0.875rem] sm:col-span-1">{{ carName(b.car_slug) }}</span>
            <span class="col-span-2 text-[0.875rem] sm:col-span-1" :class="b.kind === 'booking' ? 'text-ink-muted' : 'font-medium'">{{ who(b) }}</span>
          </button>
        </li>
      </ul>
      <p v-else-if="loaded" class="mt-3 rounded-[var(--radius-m)] bg-surface p-4 text-[0.9375rem] text-ink-muted ring-1 ring-line/70">Nema zakazanih termina.</p>
    </section>
  </div>
</template>

<style scoped>
.row { display: grid; grid-template-columns: 116px minmax(0, 1fr); }
@media (min-width: 640px) { .row { grid-template-columns: 168px minmax(0, 1fr); } }
.days { display: grid; grid-template-columns: repeat(28, minmax(0, 1fr)); }
.car { box-shadow: 1px 0 0 var(--line); }
.cell { transition: background-color var(--dur-fast); }
.cell:hover { background: var(--accent-soft); }
.cell.today { box-shadow: inset 2px 0 0 var(--accent); }
.nav-btn { display: inline-flex; min-height: 44px; min-width: 44px; align-items: center; justify-content: center; border-radius: var(--radius-s); }
.nav-btn:hover { background: var(--ground); }
.blocked { background-image: repeating-linear-gradient(135deg, transparent 0 5px, color-mix(in srgb, var(--ink) 14%, transparent) 5px 7px); }
.bar:focus-visible, .cell:focus-visible { outline: 2px solid var(--ink); outline-offset: -2px; }
</style>
