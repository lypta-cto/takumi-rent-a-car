<script setup lang="ts">
// /v2 only — bydrive footer: centred call to action with a thin arc, then one light-grey bar
// (logo · address · contact icons · © + photo credits + language).
const { c, lp, lang, contact, waLink } = useSite()
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const iconLink = 'inline-flex size-11 items-center justify-center rounded-[var(--radius-s)] transition-colors duration-[var(--dur-fast)] hover:bg-ground'
</script>

<template>
  <footer class="mt-[clamp(80px,8vw,120px)]">
    <div class="relative overflow-hidden px-4 pb-20 pt-10 text-center">
      <span class="mx-auto block h-[3px] w-[124px] rounded-full bg-ink-muted" aria-hidden="true" />
      <h2 class="mx-auto mt-8 max-w-[16ch] text-step-3 leading-[1.4]">{{ c.home.ctaTitle }}</h2>
      <a :href="waLink(c.search.hello)" class="group mt-8 inline-flex flex-col items-center gap-3" :aria-label="`${c.home.ctaText} (${c.nav.whatsapp})`">
        <span class="inline-flex size-[46px] items-center justify-center rounded-[var(--radius-s)] bg-ink text-ground transition-[scale] duration-[var(--dur-fast)] group-hover:scale-105 group-active:scale-95">
          <svg viewBox="0 0 16 16" class="size-4" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </span>
        <span class="text-[0.75rem] font-bold">{{ c.home.ctaText }}</span>
      </a>
      <svg viewBox="0 0 400 46" class="absolute bottom-0 left-1/2 w-[390px] -translate-x-1/2 text-line" fill="none" aria-hidden="true"><path d="M1 46C60 14 130 1 200 1s140 13 199 45" stroke="currentColor" /></svg>
    </div>
    <div class="border-t border-line bg-surface">
      <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-[clamp(16px,2.2vw,32px)] py-5 text-[0.875rem] text-ink-muted max-md:flex-col max-md:text-center">
        <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 items-center"><V2Logo size="sm" /></NuxtLink>
        <p><span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span>, {{ c.meta.city }} · <span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span></p>
        <ul class="flex items-center gap-1 text-ink">
          <li>
            <a :href="waLink(c.search.hello)" :class="iconLink" :aria-label="c.nav.whatsapp">
              <svg viewBox="0 0 16 16" class="size-[18px]" fill="none" aria-hidden="true"><path d="M8 2.25a5.75 5.75 0 0 0-4.98 8.63l-.77 2.87 2.94-.75A5.75 5.75 0 1 0 8 2.25Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><path d="M5.9 6.1c.1 1.9 1.8 3.7 4 4l.7-.9-1.2-.7-.6.5a3 3 0 0 1-1.7-1.7l.5-.6-.7-1.2-1 .6Z" fill="currentColor" /></svg>
            </a>
          </li>
          <li>
            <a :href="tel" :class="iconLink" :aria-label="c.home.call">
              <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /></svg>
            </a>
          </li>
          <li>
            <a :href="`mailto:${contact.email}`" :class="iconLink" :aria-label="c.home.mail">
              <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8" /><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </a>
          </li>
          <li>
            <NuxtLink :to="lp('kontakt')" :class="iconLink" :aria-label="c.nav.contact">
              <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" stroke="currentColor" stroke-width="1.8" /><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.8" /></svg>
            </NuxtLink>
          </li>
        </ul>
        <div class="flex flex-wrap items-center justify-center gap-x-4">
          <span>© {{ new Date().getFullYear() }} {{ c.footer.rights }}</span>
          <NuxtLink :to="lp('fotografije')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-ink">{{ c.footer.photos }}</NuxtLink>
          <LangSwitch :label="c.nav.langFooter" class="-mx-2.5 text-ink" />
        </div>
      </div>
    </div>
  </footer>
</template>
