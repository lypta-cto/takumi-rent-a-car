<script setup lang="ts">
// Floating contact buttons (right edge, like the reference): WhatsApp · Viber · phone. Slide in after load.
const { c, contact, waLink } = useSite()
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const viber = computed(() => `viber://chat?number=%2B${contact.whatsapp}`)
const items = computed(() => [
  { href: waLink(c.value.search.hello), label: c.value.home.float.whatsapp, icon: 'whatsapp-logo' as const },
  { href: viber.value, label: c.value.home.float.viber, icon: 'chat-circle-dots' as const },
  { href: tel.value, label: c.value.home.float.call, icon: 'phone' as const },
])
</script>

<template>
  <nav class="fixed bottom-4 right-3 z-30 flex flex-col gap-2 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2" :aria-label="c.contact.title">
    <a v-for="(it, i) in items" :key="it.icon" :href="it.href" :aria-label="it.label" :title="it.label" class="float-btn group" :style="{ animationDelay: `${900 + i * 90}ms` }">
      <Icon :name="it.icon" class="size-[22px]" />
      <span class="pointer-events-none absolute right-[calc(100%+10px)] whitespace-nowrap rounded-[8px] bg-field px-3 py-1.5 text-[0.8125rem] font-medium text-on-field opacity-0 shadow-[var(--shadow-2)] transition-[opacity,translate] duration-[var(--dur-fast)] translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 max-sm:hidden">{{ it.label }}</span>
    </a>
  </nav>
</template>

<style scoped>
.float-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 999px; background: var(--accent); color: var(--on-accent); box-shadow: 0 6px 18px -6px rgba(0,0,0,.45); animation: float-in 520ms var(--ease-out) both; transition: scale var(--dur-fast) var(--ease-out); }
.float-btn:hover { scale: 1.08; }
.float-btn:active { scale: .96; }
@keyframes float-in { from { opacity: 0; transform: translateX(24px); } }
@media (prefers-reduced-motion: reduce) { .float-btn { animation: none; } }
@media (max-width: 639px) { .float-btn:not(:first-child) { display: none; } }
</style>
