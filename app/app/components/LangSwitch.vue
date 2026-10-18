<script setup lang="ts">
const props = withDefaults(defineProps<{ label?: string }>(), { label: undefined })
const { locale, locales } = useI18n()
const switchPath = useSwitchLocalePath()
const { c } = useSite()
</script>

<template>
  <nav :aria-label="props.label ?? c.nav.lang" class="flex">
    <NuxtLink
      v-for="l in locales"
      :key="l.code"
      :to="switchPath(l.code)"
      :aria-current="l.code === locale ? 'true' : undefined"
      :aria-label="c.langNames[l.code]"
      :lang="l.language"
      class="inline-flex min-h-11 min-w-10 items-center justify-center text-[0.8125rem] transition-opacity duration-[var(--dur-fast)]"
      :class="l.code === locale ? 'opacity-100' : 'opacity-70 hover:opacity-100'"
    >{{ l.name }}</NuxtLink>
  </nav>
</template>
