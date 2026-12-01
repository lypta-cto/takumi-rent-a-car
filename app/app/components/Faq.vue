<script setup lang="ts">
// FAQ accordion (same pattern as the home page). The copy also feeds FAQPage JSON-LD (usePageSeo).
const { c, rich, waLink } = useSite()
const open = ref<number | null>(0)
</script>

<template>
  <div>
    <SectionHead eyebrow="FAQ" :title="c.home.faqTitle" :text="c.home.faqText" center />
    <ul class="mx-auto mt-10 grid max-w-[52rem] gap-2.5">
      <li
        v-for="(f, i) in c.faq.items" :key="f.q" v-reveal="i * 40"
        class="rounded-[var(--radius-m)] bg-surface shadow-[var(--shadow-1)] ring-1 transition-shadow duration-[var(--dur-base)]"
        :class="open === i ? 'ring-accent/50' : 'ring-line/70'"
      >
        <h3>
          <button
            :id="`faq-q-${i}`" type="button" class="flex min-h-16 w-full items-center gap-4 px-5 text-left text-step-0 font-semibold"
            :aria-expanded="open === i" :aria-controls="`faq-a-${i}`" @click="open = open === i ? null : i"
          >
            <span class="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-accent-soft text-accent-ink transition-transform duration-[var(--dur-base)]" :class="open === i ? 'rotate-45' : ''"><Icon name="plus" class="size-4" /></span>
            <span class="flex-1">{{ f.q }}</span>
            <Icon name="caret-down" class="size-5 text-ink-muted transition-transform duration-[var(--dur-base)]" :class="open === i ? 'rotate-180' : ''" />
          </button>
        </h3>
        <div :id="`faq-a-${i}`" role="region" :aria-labelledby="`faq-q-${i}`" class="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]" :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="open !== i">
          <div class="overflow-hidden"><p class="px-5 pb-5 pl-[4.25rem] text-ink-muted" v-html="rich(f.a)" /></div>
        </div>
      </li>
    </ul>
    <p class="mt-8 text-center">
      <span class="inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full bg-accent-soft px-5 py-2.5 text-[0.9375rem]">{{ c.home.faqMore }} <a :href="waLink(c.search.hello)" class="font-semibold text-accent-ink underline underline-offset-4">{{ c.home.faqMoreLink }}</a></span>
    </p>
  </div>
</template>
