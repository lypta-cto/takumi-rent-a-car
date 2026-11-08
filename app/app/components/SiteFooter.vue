<script setup lang="ts">
const { c, lp, lang, contact, waLink } = useSite()
const link = 'inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-muted-on-field'
</script>

<template>
  <footer class="frame on-field mb-2 mt-[var(--section)] bg-field text-on-field">
    <div class="grid gap-12 p-[clamp(24px,4vw,56px)] lg:grid-cols-12">
      <div class="lg:col-span-4">
        <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 items-center"><Logo size="lg" /></NuxtLink>
        <p class="mt-4 max-w-[34ch] text-[0.9375rem] text-muted-on-field">{{ c.footer.text }}</p>
        <ul class="mt-6 grid gap-2.5 text-[0.8125rem]">
          <li v-for="b in c.footer.badges" :key="b" class="inline-flex items-center gap-2.5">
            <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-on-field/10" aria-hidden="true">
              <svg viewBox="0 0 16 16" class="size-3" fill="none"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </span>{{ b }}
          </li>
        </ul>
      </div>
      <nav class="grid grid-cols-2 gap-x-8 gap-y-10 text-[0.9375rem] sm:grid-cols-3 lg:col-span-7 lg:col-start-6" :aria-label="c.nav.footer">
        <div>
          <p class="text-[0.8125rem] text-muted-on-field">{{ c.footer.rent }}</p>
          <ul class="mt-2">
            <li><NuxtLink :to="lp('flota')" :class="link">{{ c.nav.fleet }}</NuxtLink></li>
            <li><NuxtLink :to="lp('uslovi-i-cene')" :class="link">{{ c.nav.terms }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <p class="text-[0.8125rem] text-muted-on-field">{{ c.footer.company }}</p>
          <ul class="mt-2">
            <li><NuxtLink :to="lp('kako-funkcionise')" :class="link">{{ c.nav.how }}</NuxtLink></li>
            <li><NuxtLink :to="lp('kontakt')" :class="link">{{ c.nav.contact }}</NuxtLink></li>
          </ul>
        </div>
        <div class="col-span-2 sm:col-span-1">
          <p class="text-[0.8125rem] text-muted-on-field">{{ c.footer.contact }}</p>
          <ul class="mt-2">
            <li><a :href="waLink(c.search.hello)" :class="link">{{ c.nav.whatsapp }} →</a></li>
            <li><a :href="`tel:${contact.phone.replace(/\s/g, '')}`" :class="[link, 'tnum whitespace-nowrap']"><span class="tbd" :data-tbd="c.tbd">{{ contact.phone }}</span></a></li>
          </ul>
          <p class="mt-3 text-[0.8125rem] leading-relaxed text-muted-on-field">
            <span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span><br>
            <span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span>
          </p>
        </div>
      </nav>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line-on-field px-[clamp(24px,4vw,56px)] py-3 text-[0.8125rem] text-muted-on-field">
      <p class="flex flex-wrap items-center gap-x-4">
        <span>© {{ new Date().getFullYear() }} {{ c.footer.rights }}</span>
        <NuxtLink :to="lp('fotografije')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-on-field">{{ c.footer.photos }}</NuxtLink>
      </p>
      <LangSwitch :label="c.nav.langFooter" class="-mx-2.5" />
    </div>
  </footer>
</template>


<style scoped>
/* [[to confirm]] markers on the black field: .on-field in main.css */
footer { color-scheme: dark; }
</style>
