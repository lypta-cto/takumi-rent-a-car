<script setup lang="ts">
const { c } = useSite()
const route = useRoute()
const baseName = useRouteBaseName()
// Home renders its own header inside the hero photo frame.
const isHome = computed(() => baseName(route) === 'index')
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">{{ c.skip }}</a>
    <!-- Same header as on the home hero: dark rounded frame, glass nav, identical geometry. -->
    <div v-if="!isHome" class="relative z-30 pt-2">
      <div class="frame on-photo relative h-[76px] !overflow-visible bg-field text-on-photo">
        <SiteHeader overlay />
      </div>
    </div>
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
