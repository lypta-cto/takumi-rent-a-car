<script setup lang="ts">
import type { Booking, Inquiry, InquiryStatus } from '~/composables/useAdmin'

// Enquiries from the site, newest first. Status workflow: Novi → U kontaktu → Potvrđen / Odbijen.
// "Napravi rezervaciju" opens the booking dialog prefilled from the enquiry (and confirms it on save).
const emit = defineEmits<{ book: [b: Partial<Booking>], count: [n: number] }>()
const props = defineProps<{ reload: number }>()
const { api } = useAdminApi()

const filter = ref<InquiryStatus | 'all'>('new')
const items = ref<Inquiry[]>([])
const loading = ref(false)
const failed = ref(false)
const open = ref<number | null>(null)
const loaded = ref(false)
const saved = ref<number | null>(null) // enquiry whose note was just saved ("Sačuvano" for a moment)
let savedTimer: ReturnType<typeof setTimeout> | undefined

// A quick tab switch can start two loads; only the latest one may write the list.
let seq = 0
async function load() {
  const my = ++seq
  loading.value = true; failed.value = false
  try {
    const r = await api<{ items: Inquiry[], newCount: number }>('/api/admin/inquiries', { query: filter.value === 'all' ? {} : { status: filter.value } })
    if (my !== seq) return
    items.value = r.items
    emit('count', r.newCount)
  }
  catch { if (my === seq) failed.value = true }
  finally { if (my === seq) { loading.value = false; loaded.value = true } }
}
watch([filter, () => props.reload], load, { immediate: true })

async function patch(i: Inquiry, body: Partial<Pick<Inquiry, 'status' | 'admin_note'>>) {
  try {
    Object.assign(i, await api<Inquiry>(`/api/admin/inquiries/${i.id}`, { method: 'PATCH', body }))
    if ('admin_note' in body) {
      saved.value = i.id
      clearTimeout(savedTimer)
      savedTimer = setTimeout(() => { saved.value = null }, 2500)
    }
    if ('status' in body) await load()
  }
  catch { alert('Čuvanje nije uspelo.') }
}

function book(i: Inquiry) {
  emit('book', {
    car_slug: i.car_slug ?? '', date_from: i.date_from ?? undefined, date_to: i.date_to ?? undefined,
    kind: 'booking', name: i.name, phone: i.phone, price_total: i.quote_total, inquiry_id: i.id,
    // A class-only enquiry has no car yet: the requested class goes into the note so the owner sees it while picking one.
    note: [!i.car_slug && className(i.car_class) ? `Klasa: ${className(i.car_class)}` : null, i.location, i.note].filter(Boolean).join(' · ') || null,
  })
}

const tabs: [InquiryStatus | 'all', string][] = [['new', 'Novi'], ['contacted', 'U kontaktu'], ['confirmed', 'Potvrđeni'], ['declined', 'Odbijeni'], ['all', 'Svi']]
const statuses = Object.entries(statusLabel) as [InquiryStatus, string][]
const pill: Record<InquiryStatus, string> = {
  new: 'bg-accent text-on-accent',
  contacted: 'bg-field text-on-field',
  confirmed: 'bg-success/15 text-success',
  declined: 'bg-line text-ink-muted',
}
const what = (i: Inquiry) => i.car_slug ? carName(i.car_slug) : (className(i.car_class) ? `Klasa: ${className(i.car_class)}` : 'Bilo koje vozilo')
// Same rule as the site's calculator: a same-day return counts as one day.
const nights = (i: Inquiry) => (i.date_from && i.date_to ? Math.max(1, diffDays(i.date_from, i.date_to)) : 0)
</script>

<template>
  <div>
    <div class="flex flex-wrap gap-1.5" role="group" aria-label="Status upita">
      <button
        v-for="[k, l] in tabs" :key="k" type="button" :aria-pressed="filter === k"
        class="min-h-11 shrink-0 rounded-full px-4 text-[0.875rem] font-semibold"
        :class="filter === k ? 'bg-ink text-ground' : 'bg-surface text-ink-muted ring-1 ring-line hover:text-ink'"
        @click="filter = k"
      >{{ l }}</button>
    </div>

    <p v-if="failed" class="mt-4 rounded-[var(--radius-m)] bg-surface p-5 text-[0.9375rem] text-danger ring-1 ring-line/70" role="alert">
      Upiti nisu učitani. Proverite internet vezu.
      <button type="button" class="ml-1 min-h-11 font-semibold underline underline-offset-4" @click="load">Pokušaj ponovo</button>
    </p>
    <p v-else-if="!loaded" class="mt-4 p-5 text-[0.9375rem] text-ink-muted">Učitavanje…</p>
    <p v-else-if="!loading && !items.length" class="mt-4 rounded-[var(--radius-m)] bg-surface p-5 text-[0.9375rem] text-ink-muted ring-1 ring-line/70">Nema upita u ovoj grupi.</p>

    <ul class="mt-4 grid gap-2" :class="{ 'opacity-60': loading }">
      <li v-for="i in items" :key="i.id" class="rounded-[var(--radius-m)] bg-surface ring-1 ring-line/70">
        <button type="button" class="grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 p-4 text-left sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-center" :aria-expanded="open === i.id" @click="open = open === i.id ? null : i.id">
          <span class="min-w-0">
            <span class="block truncate font-semibold">{{ i.name || (i.source === 'calculator' ? 'Sa kalkulatora' : 'Bez imena') }}</span>
            <span class="block text-[0.8125rem] text-ink-muted tnum">{{ fmtTime(i.created_at) }}</span>
          </span>
          <span class="self-start sm:order-last sm:self-center"><span class="inline-flex rounded-full px-2.5 py-1 text-[0.75rem] font-semibold" :class="pill[i.status]">{{ statusLabel[i.status] }}</span></span>
          <span class="col-span-2 text-[0.9375rem] sm:col-span-1">{{ what(i) }}</span>
          <span class="col-span-2 text-[0.9375rem] tnum sm:col-span-1">
            <template v-if="i.date_from">{{ fmtWeek(i.date_from) }} – {{ fmtWeek(i.date_to) }} <span class="text-ink-muted">· {{ daysLabel(nights(i)) }}</span></template>
            <span v-else class="text-ink-muted">bez datuma</span>
            <span v-if="i.quote_total" class="block text-[0.8125rem] text-ink-muted">po cenovniku {{ fmtEur(i.quote_total) }}</span>
          </span>
        </button>

        <div v-if="open === i.id" class="grid gap-4 border-t border-line p-4 sm:grid-cols-2">
          <dl class="grid content-start gap-2 text-[0.9375rem]">
            <div v-if="i.phone"><dt class="text-[0.8125rem] text-ink-muted">Telefon</dt><dd class="tnum">{{ i.phone }}</dd></div>
            <div v-if="i.location"><dt class="text-[0.8125rem] text-ink-muted">Mesto preuzimanja</dt><dd>{{ i.location }}</dd></div>
            <div v-if="i.note"><dt class="text-[0.8125rem] text-ink-muted">Napomena klijenta</dt><dd class="whitespace-pre-line">{{ i.note }}</dd></div>
            <div><dt class="text-[0.8125rem] text-ink-muted">Izvor</dt><dd>{{ i.source === 'calculator' ? 'Kalkulator → WhatsApp' : 'Forma za upit → WhatsApp' }}{{ i.lang === 'en' ? ' · engleski' : '' }}</dd></div>
            <p v-if="!i.phone" class="text-[0.8125rem] text-ink-muted">Klijent nije ostavio broj — poruka je otvorena u WhatsApp-u, pa je verovatno stigla na Takumi broj.</p>
          </dl>
          <div class="grid content-start gap-3">
            <div class="flex flex-wrap gap-2">
              <a v-if="i.phone" :href="`https://wa.me/${phoneDigits(i.phone)}`" target="_blank" rel="noopener" class="btn btn-light min-h-11"><Icon name="whatsapp-logo" class="size-4 text-success" />WhatsApp</a>
              <a v-if="i.phone" :href="`tel:+${phoneDigits(i.phone)}`" class="btn btn-light min-h-11"><Icon name="phone" class="size-4" />Pozovi</a>
              <button v-if="!i.booking_id" type="button" class="btn btn-accent min-h-11" @click="book(i)"><Icon name="calendar-check" class="size-4" />Napravi rezervaciju</button>
              <span v-else class="inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-semibold text-success"><Icon name="check-circle" class="size-4" />Rezervacija napravljena</span>
            </div>
            <label class="block">
              <span class="mb-1 block text-[0.8125rem] font-medium text-ink-muted">Status</span>
              <select :value="i.status" class="block h-11 w-full rounded-[var(--radius-s)] border border-line bg-surface px-3 text-[0.9375rem]" @change="patch(i, { status: ($event.target as HTMLSelectElement).value as InquiryStatus })">
                <option v-for="[k, l] in statuses" :key="k" :value="k">{{ l }}</option>
              </select>
            </label>
            <label class="block">
              <span class="mb-1 flex items-baseline justify-between gap-3 text-[0.8125rem] font-medium text-ink-muted">Interna beleška (vidi se samo ovde)<span v-if="saved === i.id" class="inline-flex items-center gap-1 text-success" role="status"><Icon name="check-circle" class="size-3.5 self-center" />Sačuvano</span></span>
              <textarea :value="i.admin_note ?? ''" rows="2" class="block w-full rounded-[var(--radius-s)] border border-line bg-surface px-3 py-2 text-[0.9375rem]" @change="patch(i, { admin_note: ($event.target as HTMLTextAreaElement).value })" />
            </label>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
