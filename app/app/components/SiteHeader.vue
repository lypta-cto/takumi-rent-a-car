<script setup lang="ts">
// Graphite bar on every page. On the home page it starts transparent over the hero photo and turns solid
// once you scroll. Logo left · links centre (brass underline on the active one) · phone, language, enquiry right.
const props = withDefaults(defineProps<{ overlay?: boolean }>(), { overlay: false })
const { c, lp, waLink, contact } = useSite()
const open = ref(false)
const toggle = ref<HTMLButtonElement>()
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
const close = () => { open.value = false; toggle.value?.focus() }
const root = ref<HTMLElement>()
const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 24 }
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value) close() }
const onDown = (e: PointerEvent) => { if (open.value && !root.value?.contains(e.target as Node)) open.value = false }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('pointerdown', onDown)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onDown)
})
const solid = computed(() => !props.overlay || scrolled.value || open.value)

const baseName = useRouteBaseName()
const section = computed(() => String(baseName(route) ?? '').split('-slug')[0])
const links = computed(() => [
  { name: 'index', label: c.value.nav.home },
  { name: 'flota', label: c.value.nav.fleet },
  { name: 'kako-funkcionise', label: c.value.nav.how },
  { name: 'uslovi-i-cene', label: c.value.nav.terms },
  { name: 'kontakt', label: c.value.nav.contact },
].map(l => {
  const active = section.value === l.name
  return { ...l, to: lp(l.name), active, current: active ? (baseName(route) === l.name ? 'page' as const : 'true' as const) : undefined }
}))
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
</script>

<template>
  <header
    ref="root"
    class="on-field inset-x-0 top-0 z-40 text-on-field transition-[background-color,box-shadow,backdrop-filter] duration-[var(--dur-base)]"
    :class="[
      props.overlay ? 'fixed' : 'sticky',
      solid ? 'bg-field/92 shadow-[0_1px_0_var(--line-on-field)] backdrop-blur-lg' : 'bg-transparent',
    ]"
  >
    <div class="mx-auto flex h-[76px] max-w-[calc(var(--max)+2*var(--gutter))] items-center justify-between gap-4 px-[var(--gutter)]">
      <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 shrink-0 items-center"><Logo /></NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" :aria-label="c.nav.main">
        <NuxtLink
          v-for="l in links" :key="l.to" :to="l.to" :aria-current="l.current"
          class="nav-link group relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors duration-[var(--dur-fast)]"
          :class="l.active ? 'text-accent' : 'text-on-field/85 hover:text-on-field'"
        >
          {{ l.label }}
          <span class="absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="l.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-hover:bg-on-field/40'" aria-hidden="true" />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1.5 sm:gap-2">
        <a :href="tel" class="hidden min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium xl:inline-flex">
          <Icon name="phone" class="size-5 text-accent" />
          <span class="tnum tbd" :data-tbd="c.tbd">{{ contact.phone }}</span>
        </a>
        <LangSwitch class="hidden sm:flex" />
        <a :href="waLink(c.search.hello)" class="btn btn-accent hidden min-h-11 px-4 text-[0.875rem] sm:inline-flex">
          <Icon name="whatsapp-logo" class="size-[18px]" />{{ c.nav.enquire }}
        </a>
        <button
          ref="toggle" type="button"
          class="inline-flex size-11 items-center justify-center rounded-[var(--radius-s)] transition-colors duration-[var(--dur-fast)] hover:bg-on-field/10 lg:hidden"
          :aria-expanded="open" aria-controls="mobile-nav" :aria-label="open ? c.nav.close : c.nav.menu"
          @click="open = !open"
        >
          <Icon :name="open ? 'x' : 'list'" class="size-6" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out)]" enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition-opacity duration-[var(--dur-fast)]" leave-to-class="opacity-0"
    >
      <div v-if="open" id="mobile-nav" class="border-t border-line-on-field bg-field lg:hidden">
        <nav class="mx-auto flex max-w-[var(--max)] flex-col px-[var(--gutter)] pb-6 pt-2" :aria-label="c.nav.main">
          <NuxtLink
            v-for="(l, i) in links" :key="l.to" :to="l.to" :aria-current="l.current"
            class="menu-item flex min-h-14 items-center justify-between border-b border-line-on-field font-[family-name:var(--font-display)] text-step-2 font-semibold"
            :class="l.active ? 'text-accent' : ''" :style="{ animationDelay: `${i * 40}ms` }"
            @click="open = false"
          >
            {{ l.label }}
            <Icon name="arrow-right" class="size-5 opacity-60" />
          </NuxtLink>
          <a :href="tel" class="mt-5 inline-flex min-h-11 items-center gap-2 text-step-0">
            <Icon name="phone" class="size-5 text-accent" /><span class="tnum tbd" :data-tbd="c.tbd">{{ contact.phone }}</span>
          </a>
          <div class="mt-4 flex items-center justify-between gap-3">
            <LangSwitch class="-ml-2.5" />
            <a :href="waLink(c.search.hello)" class="btn btn-accent gap-2"><Icon name="whatsapp-logo" class="size-[18px]" />{{ c.nav.enquire }}</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.menu-item { animation: menu-in var(--dur-base) var(--ease-out) both; }
@keyframes menu-in { from { opacity: 0; transform: translateY(6px); } }
</style>
