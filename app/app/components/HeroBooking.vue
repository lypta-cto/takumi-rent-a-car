<script setup lang="ts">
import { classes } from '~/data/fleet'

// Booking bar docked under the hero copy: place · pickup · return · class → prefilled WhatsApp message.
// Same message shape as InquiryForm; no backend on a presentational site.
const { c, lang, waLink, fmtDate } = useSite()
const today = new Date().toISOString().slice(0, 10)
const form = reactive({ location: 0, pickup: '', ret: '', klass: '' })
const days = computed(() => (form.pickup && form.ret) ? Math.round((Date.parse(form.ret) - Date.parse(form.pickup)) / 86400000) : 0)

function send() {
  const s = c.value.search
  const k = classes.find(x => x.id === form.klass)
  const text = [
    s.message,
    `${s.class}: ${k ? k[lang.value] : s.anyClass}`,
    `${s.pickup}: ${fmtDate(form.pickup)}`,
    `${s.return}: ${fmtDate(form.ret)}`,
    days.value > 0 && `${s.length}: ${s.days(days.value)}`,
    `${s.location}: ${s.locations[form.location]}`,
  ].filter(Boolean).join('\n')
  window.location.href = waLink(text)
}
function openPicker(e: MouseEvent) {
  const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
  try { el.showPicker?.() } catch { /* native behaviour stays */ }
}
const cell = 'group relative flex min-w-0 flex-col justify-center gap-0.5 px-4 py-2.5 transition-colors duration-[var(--dur-fast)] hover:bg-ground focus-within:bg-ground'
const lbl = 'flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[var(--tracking-caps)] text-ink-muted'
const ctl = 'w-full min-w-0 appearance-none border-0 bg-transparent p-0 text-step-0 font-medium text-ink outline-none'
</script>

<template>
  <form class="booking grid grid-cols-2 overflow-hidden rounded-[var(--radius-m)] bg-surface text-ink shadow-[var(--shadow-2)] md:grid-cols-[1.25fr_1fr_1fr_1fr_auto]" @submit.prevent="send">
    <label :class="[cell, 'col-span-2 md:col-span-1']">
      <span :class="lbl"><Icon name="map-pin" class="size-4 text-accent-ink" />{{ c.search.location }}</span>
      <select v-model.number="form.location" :class="ctl">
        <option v-for="(l, i) in c.search.locations" :key="l" :value="i">{{ l }}</option>
      </select>
    </label>
    <label :class="[cell, 'border-line max-md:border-t md:border-l']">
      <span :class="lbl"><Icon name="calendar-check" class="size-4 text-accent-ink" />{{ c.search.pickup }}</span>
      <input v-model="form.pickup" type="date" :min="today" required :class="[ctl, 'date', { empty: !form.pickup }]" :aria-label="c.search.pickup" @click="openPicker">
    </label>
    <label :class="[cell, 'border-l border-line max-md:border-t']">
      <span :class="lbl"><Icon name="calendar-check" class="size-4 text-accent-ink" />{{ c.search.return }}</span>
      <input v-model="form.ret" type="date" :min="form.pickup || today" required :class="[ctl, 'date', { empty: !form.ret }]" :aria-label="c.search.return" @click="openPicker">
    </label>
    <label :class="[cell, 'col-span-2 border-line max-md:border-t md:col-span-1 md:border-l']">
      <span :class="lbl"><Icon name="car-profile" class="size-4 text-accent-ink" />{{ c.search.class }}</span>
      <select v-model="form.klass" :class="ctl">
        <option value="">{{ c.search.anyClass }}</option>
        <option v-for="k in classes" :key="k.id" :value="k.id">{{ k[lang] }}</option>
      </select>
    </label>
    <div class="col-span-2 p-2 max-md:border-t max-md:border-line md:col-span-1">
      <button type="submit" class="btn btn-accent group h-full min-h-14 w-full px-6 text-[1rem]">
        <Icon name="whatsapp-logo" class="size-5" />{{ c.home.bookCta }}
        <Icon name="arrow-right" class="size-4 transition-transform duration-[var(--dur-base)] group-hover:translate-x-1" />
      </button>
    </div>
  </form>
</template>

<style scoped>
select { background-image: none; cursor: pointer; }
.date { min-height: 1.6em; cursor: pointer; }
.date::-webkit-calendar-picker-indicator { opacity: .55; cursor: pointer; }
.date.empty:not(:focus)::-webkit-datetime-edit { color: var(--ink-muted); }
</style>
