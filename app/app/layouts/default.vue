<script setup lang="ts">
const { c } = useSite()
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-s)] focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">{{ c.skip }}</a>
    <!-- Same white header bar on every page -->
    <SiteHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
