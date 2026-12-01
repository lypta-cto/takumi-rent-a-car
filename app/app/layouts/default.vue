<script setup lang="ts">
const { c } = useSite()
const route = useRoute()
const baseName = useRouteBaseName()
// Home: the header floats transparent over the hero photo, then turns solid on scroll.
const isHome = computed(() => baseName(route) === 'index')
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-s)] focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">{{ c.skip }}</a>
    <SiteHeader :overlay="isHome" />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <FloatContacts />
  </div>
</template>
