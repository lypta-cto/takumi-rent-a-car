<script setup lang="ts">
// One brass contact button (bottom right) that unfolds into WhatsApp · Viber · phone.
// Collapsed by default; opens on click/tap, closes on Escape or a click elsewhere.
const { c, contact, waLink } = useSite()
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const viber = computed(() => `viber://chat?number=%2B${contact.whatsapp}`)
const items = computed(() => [
  { href: waLink(c.value.search.hello), label: c.value.home.float.whatsapp, icon: 'whatsapp-logo' as const },
  { href: viber.value, label: c.value.home.float.viber, icon: 'chat-circle-dots' as const },
  { href: tel.value, label: c.value.home.float.call, icon: 'phone' as const },
])
const open = ref(false)
const root = ref<HTMLElement>()
const btn = ref<HTMLButtonElement>()
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value) { open.value = false; btn.value?.focus() } }
const onDown = (e: PointerEvent) => { if (open.value && !root.value?.contains(e.target as Node)) open.value = false }
onMounted(() => { window.addEventListener('keydown', onKey); document.addEventListener('pointerdown', onDown) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) })
</script>

<template>
  <div ref="root" class="dial fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6" :class="{ open }">
    <ul id="float-contacts" class="flex flex-col items-end gap-2" :aria-hidden="!open" :inert="!open">
      <li v-for="(it, i) in items" :key="it.icon" class="dial-item" :style="{ '--i': items.length - 1 - i }">
        <a :href="it.href" class="group flex items-center gap-3" @click="open = false">
          <span class="rounded-[8px] bg-field px-3 py-1.5 text-[0.875rem] font-medium text-on-field shadow-[var(--shadow-2)]">{{ it.label }}</span>
          <span class="flex size-12 items-center justify-center rounded-full bg-surface text-ink shadow-[var(--shadow-2)] ring-1 ring-line transition-colors duration-[var(--dur-fast)] group-hover:bg-accent group-hover:ring-accent"><Icon :name="it.icon" class="size-[22px]" /></span>
        </a>
      </li>
    </ul>
    <button
      ref="btn" type="button" class="dial-btn flex h-14 items-center gap-2 rounded-full bg-accent pl-4 pr-5 font-semibold text-on-accent shadow-[0_10px_24px_-8px_rgba(0,0,0,.5)]"
      :aria-expanded="open" aria-controls="float-contacts" @click="open = !open"
    >
      <span class="relative size-6">
        <Icon name="chat-circle-dots" class="dial-ic absolute inset-0 size-6" />
        <Icon name="x" class="dial-x absolute inset-0 size-6" />
      </span>
      <span class="max-sm:sr-only">{{ c.home.floatToggle }}</span>
    </button>
  </div>
</template>

<style scoped>
.dial-btn { animation: float-in 520ms var(--ease-out) 900ms both; transition: scale var(--dur-fast) var(--ease-out); }
.dial-btn:hover { scale: 1.04; }
.dial-btn:active { scale: .97; }
.dial-item { opacity: 0; transform: translateY(10px) scale(.9); pointer-events: none; transition: opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); transition-delay: calc(var(--i) * 40ms); }
.open .dial-item { opacity: 1; transform: none; pointer-events: auto; }
.dial-ic, .dial-x { transition: opacity var(--dur-fast), transform var(--dur-base) var(--ease-out); }
.dial-x { opacity: 0; transform: rotate(-90deg); }
.open .dial-x { opacity: 1; transform: none; }
.open .dial-ic { opacity: 0; transform: rotate(90deg); }
@keyframes float-in { from { opacity: 0; transform: translateY(24px); } }
@media (prefers-reduced-motion: reduce) { .dial-btn { animation: none; } .dial-item, .dial-ic, .dial-x { transition: none; } }
</style>
