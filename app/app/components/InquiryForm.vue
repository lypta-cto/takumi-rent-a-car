<script setup lang="ts">
import { classes } from '~/data/fleet'

// Presentational site: the enquiry becomes a prefilled WhatsApp message (no backend).
// variant "bar" = the white card over the hero; "stack" = full form on contact / car pages.
const props = withDefaults(defineProps<{ variant?: 'bar' | 'stack', presetClass?: string, car?: string }>(), { variant: 'stack' })
const { c, lang, waLink, fmtDate } = useSite()

const today = new Date().toISOString().slice(0, 10)
const form = reactive({ pickup: '', ret: '', location: 0, klass: props.presetClass ?? '', name: '', note: '' })

const days = computed(() => (form.pickup && form.ret) ? Math.round((Date.parse(form.ret) - Date.parse(form.pickup)) / 86400000) : 0)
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

function send() {
  window.location.href = waLink(message.value)
}

// 48px tall controls (a 44px+ tap target with the underline), same height for input, select and date.
const field = 'field block h-12 w-full min-w-0 appearance-none rounded-none border-0 border-b border-field-line bg-transparent pb-1 pt-2 text-step-0 leading-tight outline-offset-4 transition-colors duration-[var(--dur-fast)] focus:border-ink'
const fieldPh = 'pointer-events-none absolute inset-0 flex items-center truncate pb-1 pt-2 text-step-0 leading-tight text-ink-muted peer-focus:opacity-0'
const label = 'text-[0.75rem] text-ink-muted'

// Bar variant pieces. The control fills the whole box so the tap target is the box.
const seg = 'relative block min-w-0 rounded-[var(--radius-s)] bg-surface transition-[background-color,box-shadow] duration-[var(--dur-fast)] focus-within:shadow-[inset_0_0_0_1.5px_var(--ink)] lg:bg-transparent lg:hover:bg-surface lg:focus-within:bg-surface'
const sep = 'lg:before:absolute lg:before:inset-y-3.5 lg:before:-left-px lg:before:w-px lg:before:bg-line'
const segLabel = 'pointer-events-none absolute left-3.5 top-2.5 z-[1] text-[0.75rem] leading-none text-ink-muted lg:left-4'
const segIcon = 'pointer-events-none absolute bottom-[13px] left-3.5 z-[1] size-4 text-ink-muted lg:left-4'
// Our own "select a date" text: iOS shows nothing in an empty date input, Chrome shows "dd. mm. yyyy.".
const segPh = 'pointer-events-none absolute inset-0 flex items-center truncate pb-2 pl-9 pr-3 pt-6 text-step-0 leading-tight text-ink-muted peer-focus:opacity-0 lg:pl-10'
const segChevron = 'pointer-events-none absolute bottom-[16px] right-3.5 size-3 text-ink-muted'
const segControl = 'relative block h-14 w-full min-w-0 cursor-pointer appearance-none truncate rounded-[var(--radius-s)] bg-transparent pb-2 pl-9 pr-3 pt-6 text-step-0 leading-tight text-ink outline-none lg:h-[60px] lg:pl-10'

// Date fields: the native calendar glyph is hidden (we draw our own), so open the picker on click.
function openPicker(e: MouseEvent) {
  const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
  try { el.showPicker?.() } catch { /* unsupported or not allowed — native behaviour stays */ }
}
</script>

<template>
  <!-- Bar: floating-label fields (the whole box is the control, ≥56px tall). Boxed on phones,
       one row with hairline separators from lg up (Horizone search bar). -->
  <form
    v-if="props.variant === 'bar'"
    class="rounded-[var(--radius-m)] bg-ground p-2 text-ink shadow-[var(--shadow-2)] lg:p-2"
    @submit.prevent="send"
  >
    <div class="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-[1.35fr_1fr_1fr_1fr_auto] lg:gap-0">
      <label :class="[seg, 'col-span-2 lg:col-span-1']">
        <span :class="segLabel">{{ c.search.location }}</span>
        <svg :class="segIcon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 14s4.5-4.1 4.5-7.6a4.5 4.5 0 0 0-9 0C3.5 9.9 8 14 8 14Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><circle cx="8" cy="6.4" r="1.6" stroke="currentColor" stroke-width="1.4" /></svg>
        <select v-model.number="form.location" :class="[segControl, 'pr-8']">
          <option v-for="(l, i) in c.search.locations" :key="l" :value="i">{{ l }}</option>
        </select>
        <svg :class="segChevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </label>
      <label :class="[seg, sep]">
        <span :class="segLabel">{{ c.search.pickup }} <span class="sr-only">({{ c.search.required }})</span></span>
        <svg :class="[segIcon, 'max-[379px]:hidden']" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" stroke-width="1.4" /><path d="M2.5 7h11M5.5 2v3M10.5 2v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
        <input v-model="form.pickup" type="date" :min="today" required :class="[segControl, 'date peer max-[379px]:pl-3.5 max-[379px]:pr-2', { empty: !form.pickup }]" @click="openPicker">
        <span v-if="!form.pickup" :class="[segPh, 'max-[379px]:pl-3.5']" aria-hidden="true">{{ c.search.datePh }}</span>
      </label>
      <label :class="[seg, sep]">
        <span :class="segLabel">{{ c.search.return }} <span class="sr-only">({{ c.search.required }})</span></span>
        <svg :class="[segIcon, 'max-[379px]:hidden']" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" stroke-width="1.4" /><path d="M2.5 7h11M5.5 2v3M10.5 2v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
        <input v-model="form.ret" type="date" :min="form.pickup || today" required :class="[segControl, 'date peer max-[379px]:pl-3.5 max-[379px]:pr-2', { empty: !form.ret }]" @click="openPicker">
        <span v-if="!form.ret" :class="[segPh, 'max-[379px]:pl-3.5']" aria-hidden="true">{{ c.search.datePh }}</span>
      </label>
      <label :class="[seg, 'col-span-2 lg:col-span-1', sep]">
        <span :class="segLabel">{{ c.search.class }}</span>
        <svg :class="segIcon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 10.5V8.8c0-.5.3-.9.8-1l1.4-.4 1.4-2.2c.3-.4.7-.7 1.2-.7h2.6c.5 0 .9.2 1.2.6l1.7 2.3 1 .3c.4.1.7.5.7 1v1.8c0 .3-.2.5-.5.5H2.5a.5.5 0 0 1-.5-.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" /><circle cx="5" cy="11" r="1.4" fill="var(--ground)" stroke="currentColor" stroke-width="1.3" /><circle cx="11" cy="11" r="1.4" fill="var(--ground)" stroke="currentColor" stroke-width="1.3" /></svg>
        <select v-model="form.klass" :class="[segControl, 'pr-8']">
          <option value="">{{ c.search.anyClass }}</option>
          <option v-for="k in classes" :key="k.id" :value="k.id">{{ k[lang] }}</option>
        </select>
        <svg :class="segChevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </label>
      <button type="submit" class="btn btn-dark col-span-2 min-h-14 gap-2.5 px-7 lg:col-span-1 lg:ml-2 lg:min-h-[60px]">
        {{ c.search.submit }}
        <svg viewBox="0 0 16 16" class="size-4" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>
    <ul class="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line px-2 pb-1.5 pt-3 text-[0.8125rem] text-ink-muted lg:px-4">
      <li v-for="n in c.search.notes" :key="n" class="inline-flex items-center gap-2">
        <svg viewBox="0 0 16 16" class="size-3.5 shrink-0 text-success" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>{{ n }}
      </li>
    </ul>
  </form>

  <form v-else class="grid gap-x-6 gap-y-7 sm:grid-cols-2" @submit.prevent="send">
    <label class="grid gap-1">
      <span :class="label">{{ c.search.pickup }} <span aria-hidden="true">*</span><span class="sr-only">({{ c.search.required }})</span></span>
      <span class="relative block">
        <input v-model="form.pickup" type="date" :min="today" required :class="[field, 'date-stack peer', { empty: !form.pickup }]">
        <span v-if="!form.pickup" :class="fieldPh" aria-hidden="true">{{ c.search.datePh }}</span>
      </span>
    </label>
    <label class="grid gap-1">
      <span :class="label">{{ c.search.return }} <span aria-hidden="true">*</span><span class="sr-only">({{ c.search.required }})</span></span>
      <span class="relative block">
        <input v-model="form.ret" type="date" :min="form.pickup || today" required :class="[field, 'date-stack peer', { empty: !form.ret }]">
        <span v-if="!form.ret" :class="fieldPh" aria-hidden="true">{{ c.search.datePh }}</span>
      </span>
    </label>
    <label class="grid gap-1">
      <span :class="label">{{ c.search.location }}</span>
      <select v-model.number="form.location" :class="field">
        <option v-for="(l, i) in c.search.locations" :key="l" :value="i">{{ l }}</option>
      </select>
    </label>
    <label v-if="!props.car" class="grid gap-1">
      <span :class="label">{{ c.search.class }}</span>
      <select v-model="form.klass" :class="field">
        <option value="">{{ c.search.anyClass }}</option>
        <option v-for="k in classes" :key="k.id" :value="k.id">{{ k[lang] }}</option>
      </select>
    </label>
    <label class="grid gap-1">
      <span :class="label">{{ c.search.name }}</span>
      <input v-model="form.name" type="text" autocomplete="name" :class="field">
    </label>
    <!-- Pairs up evenly: with a car (no class field) the note takes the whole last row -->
    <label class="grid gap-1" :class="props.car ? 'sm:col-span-2' : ''">
      <span :class="label">{{ c.search.note }}</span>
      <input v-model="form.note" type="text" :class="field">
    </label>
    <div class="sm:col-span-2">
      <button type="submit" class="btn btn-dark min-h-12 px-7">{{ c.search.submit }}</button>
    </div>
  </form>
</template>

<style scoped>
.date::-webkit-calendar-picker-indicator { display: none; }
.date::-webkit-date-and-time-value, .date-stack::-webkit-date-and-time-value { text-align: left; }
/* Empty and not focused: the native "dd. mm. yyyy." is hidden under our own placeholder (iOS shows none at all). */
.empty:not(:focus)::-webkit-datetime-edit { color: transparent; }
.empty:not(:focus) { color: transparent; }
</style>
