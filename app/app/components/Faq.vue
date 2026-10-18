<script setup lang="ts">
const { c, waLink } = useSite()
</script>

<template>
  <div class="grid gap-10 lg:grid-cols-12">
    <div class="lg:col-span-4">
      <SectionHead :title="c.faq.title" :text="c.faq.text" />
      <a :href="waLink(c.search.hello)" class="btn btn-light mt-6">{{ c.faq.cta }} →</a>
    </div>
    <div class="border-t border-line lg:col-span-7 lg:col-start-6">
      <details v-for="(f, i) in c.faq.items" :key="f.q" class="group border-b border-line" :open="i === 0">
        <summary class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-step-1 [&::-webkit-details-marker]:hidden">
          {{ f.q }}
          <span class="flex size-7 shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,color,rotate] duration-[var(--dur-base)] ease-[var(--ease-out)] group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-ground" aria-hidden="true">
            <svg viewBox="0 0 12 12" class="size-3" fill="none"><path d="M6 2v8M2 6h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>
          </span>
        </summary>
        <Rich as="p" :text="f.a" class="max-w-[60ch] pb-6 text-ink-muted" />
      </details>
    </div>
  </div>
</template>
