<script setup lang="ts">
import { classes } from '~/data/fleet'
// Graphite footer: about + contacts · pages · cars by class · contact buttons; © row below.
const { c, lp, lang, contact, waLink } = useSite()
const tel = computed(() => `tel:${contact.phone.replace(/\s/g, '')}`)
const viber = computed(() => `viber://chat?number=%2B${contact.whatsapp}`)
const link = 'inline-flex min-h-11 items-center gap-2 text-on-field/80 transition-colors duration-[var(--dur-fast)] hover:text-accent'
const bullet = "inline-flex min-h-11 items-center gap-2.5 text-on-field/80 transition-colors duration-[var(--dur-fast)] hover:text-accent before:size-1.5 before:shrink-0 before:rounded-full before:bg-accent before:content-['']"
const head = 'mb-3 border-b border-line-on-field pb-3 font-[family-name:var(--font-display)] text-step-1 font-semibold text-on-field'
</script>

<template>
  <footer class="on-field relative overflow-hidden bg-field text-on-field">
    <div class="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_65%)]" aria-hidden="true" />
    <div class="wrap relative grid gap-4 pb-10 pt-[clamp(56px,7vw,96px)] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] [&>*]:rounded-[var(--radius-m)] [&>*]:bg-field-2 [&>*]:p-6 [&>*]:ring-1 [&>*]:ring-line-on-field">
      <div>
        <NuxtLink :to="lp('index')" :aria-label="c.nav.home" class="inline-flex min-h-11 items-center"><Logo size="lg" /></NuxtLink>
        <p class="mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted-on-field">{{ c.footer.text }}</p>
        <ul class="mt-6 grid gap-1 text-[0.9375rem]">
          <li><span class="inline-flex items-start gap-2.5 text-on-field/80"><Icon name="map-pin" class="mt-0.5 size-5 text-accent" /><span><span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span>, {{ c.meta.city }}</span></span></li>
          <li v-for="p in [contact.phone, contact.phone2]" :key="p"><a :href="`tel:${p.replace(/\s/g, '')}`" :class="link"><Icon name="phone" class="size-5 text-accent" /><span class="tnum">{{ p }}</span></a></li>
          <li><a :href="`mailto:${contact.email}`" :class="link"><Icon name="envelope-simple" class="size-5 text-accent" /><span class="tbd" :data-tbd="c.tbd">{{ contact.email }}</span></a></li>
        </ul>
      </div>
      <nav :aria-label="c.nav.footer">
        <p :class="head">{{ c.footer.company }}</p>
        <ul>
          <li><NuxtLink :to="lp('index')" :class="bullet">{{ c.nav.homeLink }}</NuxtLink></li>
          <li><NuxtLink :to="lp('flota')" :class="bullet">{{ c.nav.fleet }}</NuxtLink></li>
          <li><NuxtLink :to="lp('kako-funkcionise')" :class="bullet">{{ c.nav.how }}</NuxtLink></li>
          <li><NuxtLink :to="lp('uslovi-i-cene')" :class="bullet">{{ c.nav.terms }}</NuxtLink></li>
          <li><NuxtLink :to="lp('kontakt')" :class="bullet">{{ c.nav.contact }}</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <p :class="head">{{ c.footer.rent }}</p>
        <ul>
          <li v-for="k in classes" :key="k.id"><NuxtLink :to="lp({ name: 'flota', query: { klasa: k.id } })" :class="bullet">{{ k[lang] }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p :class="head">{{ c.footer.contact }}</p>
        <p class="text-[0.9375rem] text-on-field/80">{{ c.contact.hours }}: <span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span></p>
        <p class="mt-1 text-[0.9375rem] text-on-field/80">{{ c.contact.airportText }}</p>
        <p class="mt-1 text-[0.9375rem] text-on-field/80">{{ c.contact.bothApps }}</p>
        <div class="mt-5 flex gap-2">
          <a :href="waLink(c.search.hello)" class="foot-btn" :aria-label="c.home.float.whatsapp"><Icon name="whatsapp-logo" class="size-5" /></a>
          <a :href="viber" class="foot-btn" :aria-label="c.home.float.viber"><Icon name="chat-circle-dots" class="size-5" /></a>
          <a :href="tel" class="foot-btn" :aria-label="c.home.float.call"><Icon name="phone" class="size-5" /></a>
        </div>
      </div>
    </div>
    <!-- hairline on the inner row, so it lines up with the cards instead of running into the gutter -->
    <div class="wrap relative">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line-on-field py-4 text-[0.8125rem] text-muted-on-field">
        <span>© {{ new Date().getFullYear() }} {{ c.footer.rights }}</span>
        <div class="flex flex-wrap items-center gap-x-4">
          <NuxtLink :to="lp('fotografije')" class="inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] hover:text-on-field">{{ c.footer.photos }}</NuxtLink>
          <LangSwitch :label="c.nav.langFooter" class="-mx-2.5" />
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { color-scheme: dark; }
.foot-btn { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 999px; background: color-mix(in srgb, var(--on-field) 8%, transparent); color: var(--on-field); transition: background-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), translate var(--dur-fast) var(--ease-out); }
@media (hover: hover) { .foot-btn:hover { background: var(--accent); color: var(--on-accent); translate: 0 -2px; } }
</style>
