<script setup lang="ts">
// Imported, not fetched: public/ files are not reachable through Nitro's internal fetch during SSR.
import creditsJson from '~~/public/images/credits.json'

definePageMeta({ i18n: { paths: { en: '/photos' } } })
const { c } = useSite()
usePageSeo({ title: c.value.credits.title, noindex: true })

interface Credit { file: string, title?: string, author: string, license: string, licenseUrl?: string, sourceUrl: string, modified?: string }
const credits = creditsJson as Credit[]
</script>

<template>
  <div class="pb-[clamp(64px,8vw,112px)]">
    <PageHero eyebrow="Wikimedia Commons · Unsplash · Coverr" :title="c.credits.title" :text="c.credits.text" :crumb="c.credits.title" />
    <div class="wrap pt-[clamp(32px,5vw,56px)]">
      <ul class="overflow-hidden rounded-[var(--radius-l)] bg-surface shadow-[var(--shadow-1)] ring-1 ring-line/70">
        <li v-for="cr in credits" :key="cr.file" class="grid gap-1 border-t border-line px-5 py-4 text-[0.9375rem] first:border-0 sm:px-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-6">
          <span class="min-w-0 break-words text-ink-muted">{{ cr.file }}</span>
          <span class="min-w-0 break-words"><a :href="cr.sourceUrl" target="_blank" rel="noopener" class="link-u font-medium">{{ cr.title || cr.file }}</a><span class="text-ink-muted"> · {{ cr.author }}</span></span>
          <span><a v-if="cr.licenseUrl" :href="cr.licenseUrl" target="_blank" rel="noopener" class="link-u text-accent-ink">{{ cr.license }}</a><template v-else>{{ cr.license }}</template><span v-if="cr.modified" class="text-ink-muted"> · {{ c.credits.modified }}</span></span>
        </li>
      </ul>
    </div>
  </div>
</template>
