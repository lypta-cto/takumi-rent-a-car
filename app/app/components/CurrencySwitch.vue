<script setup lang="ts">
// EUR / RSD / USD segmented switch. The choice lives in a cookie, so every price on the site follows it.
withDefaults(defineProps<{ dark?: boolean }>(), { dark: false })
const { c } = useSite()
const { currency, currencies } = usePrice()
</script>

<template>
  <div class="inline-flex rounded-[var(--radius-s)] p-1" :class="dark ? 'bg-on-field/10' : 'bg-ground ring-1 ring-line'" role="group" :aria-label="c.pricing.currency">
    <button
      v-for="cur in currencies" :key="cur" type="button" :aria-pressed="currency === cur"
      class="relative min-h-9 min-w-12 rounded-[7px] px-2.5 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] text-[0.8125rem] font-semibold tracking-[0.02em] transition-colors duration-[var(--dur-fast)]"
      :class="currency === cur
        ? (dark ? 'bg-accent text-on-accent' : 'bg-ink text-ground')
        : (dark ? 'text-on-field/70 hover:text-on-field' : 'text-ink-muted hover:text-ink')"
      @click="currency = cur"
    >
      {{ cur }}
    </button>
  </div>
</template>
