<script setup lang="ts">
// Layout for the /v2 draft (bydrive layout): white header, grey footer bar, scoped v2 tokens.
const { c } = useSite()
</script>

<template>
  <div class="v2 flex min-h-dvh flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-s)] focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">{{ c.skip }}</a>
    <V2Header />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <V2Footer />
  </div>
</template>
