<script setup lang="ts">
// White bar on every page (bydrive layout): logo left, bold text links centred, search + menu icons right.
// The menu panel holds the same links plus language and WhatsApp, on every screen size.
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
  return { ...l, to: lp(l.name), active, current: active ? (baseName(route) === l.name ? 'page' as const : 'true' as const) : undefined }
}))
const icon = 'inline-flex size-11 items-center justify-center rounded-[var(--radius-s)] transition-colors duration-[var(--dur-fast)] hover:bg-surface'
</script>

<template>
  <header ref="root" class="sticky top-0 z-30 border-b border-line bg-ground/95 text-ink backdrop-blur-md">
    <div class="relative flex h-[76px] items-center justify-between gap-4 px-[clamp(16px,2.2vw,32px)]">
      <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 items-center"><Logo /></NuxtLink>

      <nav class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex" :aria-label="c.nav.main">
        <NuxtLink
          v-for="l in links" :key="l.to" :to="l.to"
          :aria-current="l.current"
          class="relative inline-flex min-h-11 items-center px-3 text-[0.8125rem] font-bold tracking-[0.2px] transition-opacity duration-[var(--dur-fast)] hover:opacity-60"
        >
          {{ l.label }}
          <span v-if="l.active" class="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-ink" aria-hidden="true" />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1">
        <LangSwitch class="mr-1 hidden font-bold sm:flex" />
        <NuxtLink :to="lp('flota')" :class="icon" :aria-label="c.home.searchLabel">
          <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z" /></svg>
        </NuxtLink>
        <button
          ref="toggle" type="button" :class="icon"
          :aria-expanded="open" aria-controls="site-menu" :aria-label="open ? c.nav.close : c.nav.menu"
          @click="open = !open"
        >
          <svg viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
            <path :d="open ? 'M6 6l12 12' : 'M4 7h16'" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="transition-[d] duration-[var(--dur-base)]" />
            <path :d="open ? 'M12 12h0' : 'M4 12h16'" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="transition-[d,opacity] duration-[var(--dur-base)]" :class="open ? 'opacity-0' : ''" />
            <path :d="open ? 'M18 6L6 18' : 'M4 17h16'" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="transition-[d] duration-[var(--dur-base)]" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out)]" enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition-opacity duration-[var(--dur-fast)]" leave-to-class="opacity-0"
    >
      <div v-if="open" id="site-menu" class="absolute right-2 top-[80px] w-[min(380px,calc(100vw-16px))] rounded-[var(--radius-m)] border border-line bg-ground text-ink shadow-[var(--shadow-2)]">
        <nav class="flex flex-col px-5 pb-5 pt-2" :aria-label="c.nav.main">
          <NuxtLink
            v-for="l in links" :key="l.to" :to="l.to"
            :aria-current="l.current"
            class="flex min-h-14 items-center justify-between border-b border-line text-step-1 font-bold"
            @click="open = false"
          >
            <span class="inline-flex items-center gap-3">
              {{ l.label }}
              <span v-if="l.active" class="size-1.5 rounded-full bg-ink" aria-hidden="true" />
            </span>
            <svg viewBox="0 0 16 16" class="size-4 text-ink-muted" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </NuxtLink>
          <div class="mt-4 flex items-center justify-between gap-3">
            <LangSwitch class="-ml-2.5 font-bold" />
            <a :href="waLink(c.search.hello)" class="btn btn-dark gap-2 px-5">{{ c.nav.whatsapp }} →</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
