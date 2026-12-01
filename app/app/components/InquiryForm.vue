<script setup lang="ts">
import { classes } from '~/data/fleet'

// The enquiry is saved for the owner's dashboard (/api/inquiries), then opens as a prefilled WhatsApp message.
// Saving never blocks WhatsApp: on error or after 2 s we go on anyway.
// Used on the contact page and on each car page (with `car`, the class field is dropped).
const props = defineProps<{ presetClass?: string, car?: string, carSlug?: string }>()
const { c, lang, waLink, fmtDate } = useSite()

const today = new Date().toISOString().slice(0, 10)
const form = reactive({ pickup: '', ret: '', location: 0, klass: props.presetClass ?? '', name: '', phone: '', note: '', website: '' })

// Same rule as the price calculator: same-day return counts as one day.
const days = computed(() => daysBetween(form.pickup, form.ret))
// Pickup moved past the chosen return: clear the return so the field asks again instead of failing on submit.
watch(() => form.pickup, (v) => { if (v && form.ret && form.ret < v) form.ret = '' })

// (The pattern escapes ( ) . / - because browsers compile it with the `v` flag, where they are syntax inside a class —
// unescaped, the whole pattern was invalid and silently ignored.)
// Plain-language message for a malformed phone (copy key search.phoneInvalid; until it exists the browser's own text shows).
function phoneCheck(e: Event) {
  const el = e.target as HTMLInputElement
  el.setCustomValidity('')
  const msg = (c.value.search as { phoneInvalid?: string }).phoneInvalid
  if (msg && el.validity.patternMismatch) el.setCustomValidity(msg)
}
const message = computed(() => {
  const s = c.value.search
  const k = classes.find(x => x.id === form.klass)
  return [
    s.message,
    props.car ? props.car : `${s.class}: ${k ? k[lang.value] : s.anyClass}`,
    `${s.pickup}: ${fmtDate(form.pickup)}`,
    `${s.return}: ${fmtDate(form.ret)}`,
    days.value > 0 && `${s.length}: ${s.days(days.value)}`,
    `${s.location}: ${s.locations[form.location]}`,
    form.name && `${s.name}: ${form.name}`,
    form.note,
  ].filter(Boolean).join('\n')
})

const sending = ref(false)
async function send() {
  sending.value = true
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 2000)
  await $fetch('/api/inquiries', {
    method: 'POST',
    signal: ctrl.signal,
    body: {
      source: 'form', car: props.carSlug, carClass: form.klass || undefined, from: form.pickup, to: form.ret,
      location: c.value.search.locations[form.location], name: form.name, phone: form.phone, note: form.note,
      lang: lang.value, website: form.website,
    },
  }).catch(() => {})
  clearTimeout(timer)
  sending.value = false
  window.location.href = waLink(message.value)
}

// Boxed 48px controls on the paper ground; ink ring on focus. Same height for input, select and date.
const field = 'field block h-12 w-full min-w-0 appearance-none rounded-[var(--radius-s)] border-0 bg-ground px-3.5 text-step-0 leading-tight shadow-[inset_0_0_0_1px_var(--line)] outline-none transition-[box-shadow,background-color] duration-[var(--dur-fast)] hover:shadow-[inset_0_0_0_1px_var(--field-line)] focus:bg-surface focus:shadow-[inset_0_0_0_1.5px_var(--ink)] user-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]'
const fieldPh = 'pointer-events-none absolute inset-y-0 left-10 right-3 flex items-center truncate text-step-0 leading-tight text-ink-muted peer-focus:opacity-0'
const label = 'text-[0.8125rem] font-semibold'
const icon = 'pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-accent-ink'

// Date fields: open the native picker on click anywhere in the box.
function openPicker(e: MouseEvent) {
  const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
  try { el.showPicker?.() } catch { /* unsupported or not allowed — native behaviour stays */ }
}
</script>

<template>
  <!-- Container query: in a narrow column (contact page at ~1024px) the two selects get a full row each,
       so "Aerodrom Nikola Tesla" is not clipped. -->
  <div class="@container">
  <form class="relative grid gap-x-4 gap-y-5 sm:grid-cols-2" @submit.prevent="send">
    <label class="grid gap-1.5">
      <span :class="label">{{ c.search.pickup }} <span aria-hidden="true" class="text-accent-ink">*</span><span class="sr-only">({{ c.search.required }})</span></span>
      <span class="relative block">
        <input v-model="form.pickup" type="date" :min="today" required :class="[field, 'date peer pl-10', { empty: !form.pickup }]" @click="openPicker">
        <Icon name="calendar-check" :class="icon" />
        <span v-if="!form.pickup" :class="fieldPh" aria-hidden="true">{{ c.search.datePh }}</span>
      </span>
    </label>
    <label class="grid gap-1.5">
      <span :class="label">{{ c.search.return }} <span aria-hidden="true" class="text-accent-ink">*</span><span class="sr-only">({{ c.search.required }})</span></span>
      <span class="relative block">
        <input v-model="form.ret" type="date" :min="form.pickup || today" required :class="[field, 'date peer pl-10', { empty: !form.ret }]" @click="openPicker">
        <Icon name="calendar-check" :class="icon" />
        <span v-if="!form.ret" :class="fieldPh" aria-hidden="true">{{ c.search.datePh }}</span>
      </span>
    </label>
    <label class="grid gap-1.5" :class="props.car ? 'sm:col-span-2' : 'sm:col-span-2 @xl:col-span-1'">
      <span :class="label">{{ c.search.location }}</span>
      <span class="relative block">
        <select v-model.number="form.location" :class="[field, 'cursor-pointer bg-[position:right_14px_center] pl-10 pr-9']">
          <option v-for="(l, i) in c.search.locations" :key="l" :value="i">{{ l }}</option>
        </select>
        <Icon name="map-pin" :class="icon" />
      </span>
    </label>
    <label v-if="!props.car" class="grid gap-1.5 sm:col-span-2 @xl:col-span-1">
      <span :class="label">{{ c.search.class }}</span>
      <span class="relative block">
        <select v-model="form.klass" :class="[field, 'cursor-pointer bg-[position:right_14px_center] pl-10 pr-9']">
          <option value="">{{ c.search.anyClass }}</option>
          <option v-for="k in classes" :key="k.id" :value="k.id">{{ k[lang] }}</option>
        </select>
        <Icon name="car" :class="icon" />
      </span>
    </label>
    <label class="grid gap-1.5">
      <span :class="label">{{ c.search.name }}</span>
      <input v-model="form.name" type="text" name="name" autocomplete="name" maxlength="120" :class="field">
    </label>
    <label class="grid gap-1.5">
      <span :class="label">{{ c.search.phone }} <span aria-hidden="true" class="text-accent-ink">*</span><span class="sr-only">({{ c.search.required }})</span></span>
      <input v-model="form.phone" type="tel" name="phone" autocomplete="tel" inputmode="tel" required maxlength="40" pattern="[+0-9][0-9 \(\)\.\/\-]{5,}" :class="field" @input="phoneCheck" @invalid="phoneCheck">
    </label>
    <label class="grid gap-1.5 sm:col-span-2">
      <span :class="label">{{ c.search.note }}</span>
      <input v-model="form.note" type="text" name="note" maxlength="1000" :class="field">
    </label>
    <!-- Honeypot: hidden from people and screen readers, bots fill it -->
    <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] size-px opacity-0">
    <div class="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
      <button type="submit" class="btn btn-accent group min-h-12 px-6 text-[1rem] disabled:cursor-progress disabled:opacity-70" :disabled="sending" :aria-busy="sending || undefined">
        <Icon name="whatsapp-logo" class="size-5" />{{ c.search.submit }}<Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
      </button>
      <p class="flex items-center gap-2 text-[0.8125rem] text-ink-muted"><Icon name="check-circle" class="size-4 text-success" />{{ c.search.notes[1] }}</p>
    </div>
  </form>
  </div>
</template>

<style scoped>
.date::-webkit-calendar-picker-indicator { display: none; }
.date::-webkit-date-and-time-value { text-align: left; }
/* Empty and not focused: the native "dd. mm. yyyy." is hidden under our own placeholder (iOS shows none at all). */
.empty:not(:focus)::-webkit-datetime-edit { color: transparent; }
.empty:not(:focus) { color: transparent; }
</style>
