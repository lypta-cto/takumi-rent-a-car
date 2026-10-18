<script setup lang="ts">
const { c, lp } = useSite()
</script>

<template>
  <div class="grid gap-12 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-6">
      <SectionHead :title="c.fine.title" :text="c.fine.text" />
      <dl class="mt-8 border-t border-line">
        <div v-for="r in c.fine.rows" :key="r.k" class="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt class="font-medium">{{ r.k }}</dt>
          <Rich as="dd" :text="r.v" class="text-[0.9375rem] text-ink-muted" />
        </div>
      </dl>
      <NuxtLink :to="lp('uslovi-i-cene')" class="btn btn-light mt-6">{{ c.fine.more }} →</NuxtLink>
    </div>
    <dl class="grid grid-cols-2 self-start overflow-hidden rounded-[var(--radius-m)] border border-line lg:col-span-5 lg:col-start-8">
      <div v-for="(s, i) in c.fine.stats" :key="s.label" class="flex flex-col p-6 sm:p-8" :class="[i % 2 === 0 ? 'border-r border-line' : '', i < 2 ? 'border-b border-line' : '']">
        <dt class="mt-3 text-[0.8125rem] text-ink-muted">{{ s.label }}</dt>
        <dd class="order-first text-step-4 leading-none wide tnum">{{ s.value }}</dd>
      </div>
    </dl>
  </div>
</template>
