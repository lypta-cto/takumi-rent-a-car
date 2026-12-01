<script setup lang="ts">
import type { Booking, BookingKind } from '~/composables/useAdmin'
import { fleet, tierIndex } from '~/data/fleet'

// Create / edit one period of a car: rental, service or blocked. A clash with another period for the same car
// comes back as 409 — the owner sees which one and can save anyway (e.g. back-to-back handover the same day).
const emit = defineEmits<{ saved: [], closed: [] }>()
const { api } = useAdminApi()

const dlg = ref<HTMLDialogElement>()
const form = reactive<Booking>({ car_slug: adminCars[0]!.slug, date_from: '', date_to: '', kind: 'booking', name: null, phone: null, note: null, price_total: null, inquiry_id: null })
const editing = ref<number | null>(null)
const clash = ref<Booking[]>([])
const error = ref('')
const busy = ref(false)
const priceTouched = ref(false)
const clashEl = ref<HTMLElement>()

function open(b: Partial<Booking> & { id?: number } = {}) {
  // Missing values (e.g. an enquiry without dates) keep the defaults instead of blanking the field.
  const given = Object.fromEntries(Object.entries(b).filter(([, v]) => v !== undefined))
  Object.assign(form, { car_slug: adminCars[0]!.slug, date_from: todayIso(), date_to: addDays(todayIso(), 3), kind: 'booking', name: null, phone: null, note: null, price_total: null, inquiry_id: null }, given)
  editing.value = b.id ?? null
  priceTouched.value = b.price_total != null
  clash.value = []
  error.value = ''
  dlg.value?.showModal()
}
defineExpose({ open })

watch(() => form.date_from, (v) => { if (v && form.date_to && form.date_to < v) form.date_to = v })

// Price list suggestion (only for rentals of cars with a price list, until the owner types a price).
// Same rule as the site's calculator: a same-day return counts as one day.
const days = computed(() => (form.date_from && form.date_to && form.date_to >= form.date_from ? Math.max(1, diffDays(form.date_from, form.date_to)) : 0))
const suggested = computed(() => {
  const car = fleet.find(f => f.slug === form.car_slug)
  return form.kind === 'booking' && car?.rates && days.value > 0 ? car.rates[tierIndex(days.value)] * days.value : null
})
watch(suggested, (v) => { if (!priceTouched.value) form.price_total = v })

async function save(force = false) {
  busy.value = true; error.value = ''
  try {
    const body = { ...form, force }
    if (editing.value) await api(`/api/admin/bookings/${editing.value}`, { method: 'PATCH', body })
    else await api('/api/admin/bookings', { method: 'POST', body })
    dlg.value?.close()
    emit('saved')
  }
  catch (e) {
    const err = e as { statusCode?: number, data?: { data?: { clash?: Booking[] } } }
    if (err.statusCode === 409) {
      clash.value = err.data?.data?.clash ?? []
      // On a phone the warning lands below the fold of the dialog: bring it into view.
      await nextTick()
      clashEl.value?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
    else error.value = 'Čuvanje nije uspelo. Proverite podatke i pokušajte ponovo.'
  }
  finally { busy.value = false }
}

async function remove() {
  if (!editing.value || !confirm('Obrisati ovaj termin? Ovo se ne može vratiti.')) return
  busy.value = true
  try {
    await api(`/api/admin/bookings/${editing.value}`, { method: 'DELETE' })
    dlg.value?.close()
    emit('saved')
  }
  catch { error.value = 'Brisanje nije uspelo.' }
  finally { busy.value = false }
}

const kinds = Object.entries(kindLabel) as [BookingKind, string][]
const field = 'block h-11 w-full min-w-0 rounded-[var(--radius-s)] border border-line bg-surface px-3 text-[0.9375rem] outline-none focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)]'
const label = 'mb-1 block text-[0.8125rem] font-medium text-ink-muted'
</script>

<template>
  <dialog ref="dlg" class="m-auto w-[min(560px,calc(100vw-24px))] rounded-[var(--radius-m)] bg-surface p-0 text-ink shadow-[var(--shadow-2)] backdrop:bg-wash/60" @close="emit('closed')">
    <form class="grid gap-4 p-5 sm:p-6" @submit.prevent="save(false)">
      <div class="flex items-center justify-between gap-4">
        <h2 class="text-step-1 font-semibold">{{ editing ? 'Izmena termina' : 'Novi termin' }}</h2>
        <button type="button" class="flex size-11 items-center justify-center rounded-full hover:bg-ground" aria-label="Zatvori" @click="dlg?.close()"><Icon name="x" class="size-5" /></button>
      </div>

      <div class="grid grid-cols-3 gap-1 rounded-[var(--radius-s)] bg-ground p-1" role="group" aria-label="Vrsta">
        <button
          v-for="[k, l] in kinds" :key="k" type="button" :aria-pressed="form.kind === k"
          class="min-h-10 rounded-[7px] text-[0.875rem] font-semibold"
          :class="form.kind === k ? 'bg-ink text-ground' : 'text-ink-muted hover:text-ink'"
          @click="form.kind = k"
        >{{ l }}</button>
      </div>

      <label>
        <span :class="label">Vozilo</span>
        <select v-model="form.car_slug" :class="field" required>
          <option value="" disabled>Izaberite vozilo</option>
          <option v-for="car in adminCars" :key="car.slug" :value="car.slug">{{ car.name }} ({{ car.year }})</option>
        </select>
      </label>
      <div class="grid gap-3 min-[400px]:grid-cols-2">
        <label><span :class="label">Od (preuzimanje)</span><input v-model="form.date_from" type="date" :class="field" required></label>
        <label><span :class="label">Do (vraćanje)</span><input v-model="form.date_to" type="date" :min="form.date_from" :class="field" required></label>
      </div>
      <p v-if="days" class="-mt-2 text-[0.8125rem] text-ink-muted">{{ daysLabel(days) }}</p>

      <template v-if="form.kind === 'booking'">
        <div class="grid gap-3 min-[400px]:grid-cols-2">
          <label><span :class="label">Ime klijenta</span><input v-model="form.name" type="text" :class="field" autocomplete="off"></label>
          <label><span :class="label">Telefon</span><input v-model="form.phone" type="tel" :class="field" autocomplete="off"></label>
        </div>
        <label>
          <span :class="label">Cena ukupno (€){{ suggested != null ? ` — po cenovniku ${fmtEur(suggested)}` : '' }}</span>
          <input v-model.number="form.price_total" type="number" min="0" step="1" inputmode="decimal" :class="field" @input="priceTouched = true">
        </label>
      </template>
      <label>
        <span :class="label">Napomena</span>
        <textarea v-model="form.note" rows="2" :class="[field, 'h-auto py-2']" />
      </label>

      <div v-if="clash.length" ref="clashEl" class="rounded-[var(--radius-s)] bg-accent-soft p-3 text-[0.875rem]" role="alert">
        <p class="font-semibold">Vozilo je zauzeto u tom periodu:</p>
        <ul class="mt-1">
          <li v-for="c in clash" :key="c.id">{{ fmtShort(c.date_from) }} – {{ fmtShort(c.date_to) }} · {{ kindLabel[c.kind] }}{{ c.name ? ` · ${c.name}` : '' }}</li>
        </ul>
        <button type="button" class="mt-1 min-h-11 font-semibold underline underline-offset-4" :disabled="busy" @click="save(true)">Sačuvaj ipak</button>
      </div>
      <p v-if="error" class="text-[0.875rem] text-danger" role="alert">{{ error }}</p>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button v-if="editing" type="button" class="min-h-11 text-[0.9375rem] font-semibold text-danger" :disabled="busy" @click="remove">Obriši</button>
        <span v-else />
        <div class="flex gap-2">
          <button type="button" class="btn btn-light min-h-11" @click="dlg?.close()">Otkaži</button>
          <button type="submit" class="btn btn-accent min-h-11 px-6" :disabled="busy">Sačuvaj</button>
        </div>
      </div>
    </form>
  </dialog>
</template>
