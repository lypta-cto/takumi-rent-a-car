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
  <div class="wrap pt-[clamp(32px,5vw,64px)]">
    <SectionHead :title="c.credits.title" :text="c.credits.text" level="h1" />
    <ul class="mt-10 border-t border-line">
      <li v-for="cr in credits" :key="cr.file" class="grid gap-1 border-b border-line py-4 text-[0.9375rem] md:grid-cols-[1fr_1.4fr_auto] md:gap-6">
        <span class="text-ink-muted">{{ cr.file }}</span>
        <span><a :href="cr.sourceUrl" target="_blank" rel="noopener" class="link-u">{{ cr.title || cr.file }}</a><span class="text-ink-muted"> · {{ cr.author }}</span></span>
        <span><a v-if="cr.licenseUrl" :href="cr.licenseUrl" target="_blank" rel="noopener" class="link-u">{{ cr.license }}</a><template v-else>{{ cr.license }}</template><span v-if="cr.modified" class="text-ink-muted"> · {{ c.credits.modified }}</span></span>
      </li>
    </ul>
  </div>
</template>
