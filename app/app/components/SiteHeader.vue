<script setup lang="ts">
// Overlay variant (white text, glass pill) is used on every page: over the home hero, and inside the
// dark header frame the layout renders on inner pages. The solid variant is kept for standalone use.
const props = withDefaults(defineProps<{ overlay?: boolean }>(), { overlay: false })
const { c, lp, waLink } = useSite()
const open = ref(false)
const toggle = ref<HTMLButtonElement>()
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
const close = () => { open.value = false; toggle.value?.focus() }
const root = ref<HTMLElement>()
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value) close() }
const onDown = (e: PointerEvent) => { if (open.value && !root.value?.contains(e.target as Node)) open.value = false }
onMounted(() => { window.addEventListener('keydown', onKey); document.addEventListener('pointerdown', onDown) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) })

// Glass on the photo: a darkening tint (not a white one) keeps white labels legible over a bright sky.
const glass = 'bg-wash/25 shadow-[inset_0_0_0_1px_rgba(255,255,255,.2)] backdrop-blur-md'

// Active by section, not exact path: a car page (/flota/<slug>) keeps "Flota" marked.
const baseName = useRouteBaseName()
const section = computed(() => String(baseName(route) ?? '').split('-slug')[0])
const links = computed(() => [
  { name: 'flota', label: c.value.nav.fleet },
  { name: 'kako-funkcionise', label: c.value.nav.how },
  { name: 'uslovi-i-cene', label: c.value.nav.terms },
  { name: 'kontakt', label: c.value.nav.contact },
].map(l => {
  const active = section.value === l.name
  // exact page → "page"; inside the section (a car page) → "true"
  return { ...l, to: lp(l.name), active, current: active ? (baseName(route) === l.name ? 'page' as const : 'true' as const) : undefined }
}))
</script>

<template>
  <header ref="root" :class="props.overlay ? 'absolute inset-x-0 top-0 z-30 text-on-photo' : 'relative z-30 bg-ground text-ink'">
    <div class="flex h-[76px] items-center justify-between gap-4 px-[clamp(16px,2.5vw,32px)]">
      <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 items-center"><Logo :inverse="props.overlay" /></NuxtLink>

      <nav
        class="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full p-1 text-[0.875rem] lg:flex"
        :class="props.overlay ? glass : 'bg-surface'"
        :aria-label="c.nav.main"
      >
        <NuxtLink
          v-for="l in links" :key="l.to" :to="l.to"
          :aria-current="l.current"
          class="inline-flex min-h-10 items-center rounded-full px-4 transition-[background-color,box-shadow] duration-[var(--dur-fast)]"
          :class="[
            props.overlay ? 'hover:bg-on-photo/15 focus-visible:outline-on-photo' : 'hover:bg-ground',
            l.active ? (props.overlay ? 'bg-on-photo/15' : 'bg-ground shadow-[var(--shadow-1)]') : '',
          ]"
        >{{ l.label }}</NuxtLink>
      </nav>

      <div class="flex items-center gap-1.5 sm:gap-2">
        <LangSwitch class="hidden rounded-full px-1 sm:flex" :class="props.overlay ? glass : ''" />
        <a
          :href="waLink(c.search.hello)"
          class="btn min-h-11 gap-2 px-3 text-[0.875rem] max-sm:size-11 max-sm:px-0 sm:px-4"
          :class="props.overlay ? 'bg-on-photo text-ink' : 'btn-dark'"
          :aria-label="c.nav.whatsapp"
        >
          <svg viewBox="0 0 16 16" class="size-[18px] shrink-0 sm:size-4" fill="none" aria-hidden="true"><path d="M8 2.25a5.75 5.75 0 0 0-4.98 8.63l-.77 2.87 2.94-.75A5.75 5.75 0 1 0 8 2.25Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><path d="M5.9 6.1c.1 1.9 1.8 3.7 4 4l.7-.9-1.2-.7-.6.5a3 3 0 0 1-1.7-1.7l.5-.6-.7-1.2-1 .6Z" fill="currentColor" /></svg>
          <span class="max-sm:sr-only">{{ c.nav.whatsapp }}</span>
        </a>
        <button
          ref="toggle" type="button"
          class="inline-flex size-11 items-center justify-center rounded-full transition-colors duration-[var(--dur-fast)] lg:hidden"
          :class="props.overlay ? `${glass} hover:bg-wash/35` : 'bg-surface hover:bg-line'"
          :aria-expanded="open" aria-controls="mobile-nav" :aria-label="open ? c.nav.close : c.nav.menu"
          @click="open = !open"
        >
          <svg viewBox="0 0 20 20" class="size-5" fill="none" aria-hidden="true">
            <path :d="open ? 'M5 5l10 10' : 'M3.5 7h13'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" class="transition-[d] duration-[var(--dur-base)]" />
            <path :d="open ? 'M15 5L5 15' : 'M3.5 13h13'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" class="transition-[d] duration-[var(--dur-base)]" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out)]" enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition-opacity duration-[var(--dur-fast)]" leave-to-class="opacity-0"
    >
      <div v-if="open" id="mobile-nav" class="absolute inset-x-2 top-[74px] rounded-[var(--radius-m)] bg-ground text-ink shadow-[var(--shadow-2)] lg:hidden">
        <nav class="flex flex-col px-5 pb-5 pt-2" :aria-label="c.nav.main">
          <NuxtLink
            v-for="l in links" :key="l.to" :to="l.to"
            :aria-current="l.current"
            class="flex min-h-14 items-center justify-between border-b border-line text-step-2 tracking-[-0.03em]"
            @click="open = false"
          >
            <span class="inline-flex items-center gap-3">
              {{ l.label }}
              <span v-if="l.active" class="size-1.5 rounded-full bg-ink" aria-hidden="true" />
            </span>
            <svg viewBox="0 0 16 16" class="size-4 text-ink-muted" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </NuxtLink>
          <div class="mt-4 flex items-center justify-between gap-3">
            <LangSwitch class="-ml-2.5" />
            <a :href="waLink(c.search.hello)" class="btn btn-dark gap-2 px-5">{{ c.nav.whatsapp }} →</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
