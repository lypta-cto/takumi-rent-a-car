<script setup lang="ts">
definePageMeta({ i18n: { paths: { en: '/contact' } } })
const { c, lang, waLink, contact } = useSite()
usePageSeo({ title: c.value.contact.title, description: c.value.contact.text })

// 20px line icons, one stroke set
const icon = {
  chat: '<path d="M4 15.5 3 18l3.2-1A7.5 7.5 0 1 0 3.5 13" /><path d="M7.5 8.5c0 2.5 1.8 4.6 4.3 5l1.2-1.3-1.6-1-1 .6a3.4 3.4 0 0 1-1.6-1.6l.6-1-1-1.6z" />',
  phone: '<path d="M5 3.5h3l1.5 4-2 1.2a9 9 0 0 0 3.8 3.8l1.2-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A13 13 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />',
  mail: '<rect x="3" y="5" width="14" height="10.5" rx="2" /><path d="m3.5 6 6.5 5 6.5-5" />',
}
const cards = computed(() => [
  { k: c.value.contact.whatsapp, v: contact.phone, sub: c.value.contact.whatsappText, href: waLink(c.value.search.hello), i: icon.chat, dark: true },
  { k: c.value.contact.phone, v: contact.phone, sub: c.value.contact.phoneText, href: `tel:${contact.phone.replace(/\s/g, '')}`, i: icon.phone, dark: false },
  { k: c.value.contact.email, v: contact.email, sub: c.value.contact.emailText, href: `mailto:${contact.email}`, i: icon.mail, dark: false },
])
</script>

<template>
  <div class="wrap pt-[clamp(32px,5vw,64px)]">
    <SectionHead :title="c.contact.title" :text="c.contact.text" level="h1" />

    <ul class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="k in cards" :key="k.k" :class="k.dark ? 'sm:col-span-2 lg:col-span-1' : ''">
        <!-- Light cards stack (icon + arrow on top, value below) from sm; the WhatsApp card spans the
             row on tablets, so it stays a single row there and only stacks from lg. -->
        <a
          :href="k.href" :target="k.href.startsWith('http') ? '_blank' : undefined" :rel="k.href.startsWith('http') ? 'noopener' : undefined"
          class="group grid h-full grid-cols-[1fr_auto] items-center gap-4 rounded-[var(--radius-m)] p-5 min-[380px]:grid-cols-[auto_1fr_auto]"
          :class="k.dark
            ? 'bg-field text-on-field on-field sm:gap-6 sm:p-7 lg:min-h-44 lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-8 lg:p-6'
            : 'bg-surface sm:min-h-44 sm:grid-cols-[1fr_auto] sm:grid-rows-[auto_1fr] sm:items-start sm:gap-8 sm:p-6'"
        >
          <span
            class="hidden items-center justify-center rounded-full min-[380px]:flex"
            :class="k.dark ? 'size-11 bg-on-field/10 sm:size-14 lg:col-start-1 lg:row-start-1 lg:size-11' : 'size-11 bg-ground sm:col-start-1 sm:row-start-1'"
          >
            <svg viewBox="0 0 20 20" class="size-5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="k.i" />
          </span>
          <span class="min-w-0" :class="k.dark ? 'lg:col-span-2 lg:row-start-2 lg:self-end' : 'sm:col-span-2 sm:row-start-2 sm:self-end'">
            <span class="block text-[0.8125rem]" :class="k.dark ? 'text-muted-on-field' : 'text-ink-muted'">{{ k.k }}</span>
            <span class="mt-0.5 block whitespace-nowrap text-step-0 leading-tight tracking-[-0.02em] tnum min-[380px]:text-step-1 sm:mt-1 sm:text-step-2 sm:tracking-[-0.03em]"><span class="tbd" :data-tbd="c.tbd">{{ k.v }}</span></span>
            <span class="mt-1.5 block text-[0.8125rem] sm:mt-2 sm:text-[0.875rem]" :class="k.dark ? 'text-muted-on-field' : 'text-ink-muted'">{{ k.sub }}</span>
          </span>
          <span
            class="flex size-10 items-center justify-center rounded-full transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
            :class="k.dark ? 'bg-on-field text-field sm:size-12 lg:col-start-2 lg:row-start-1 lg:size-10' : 'bg-accent text-on-accent sm:col-start-2 sm:row-start-1'"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" class="size-4" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </span>
        </a>
      </li>
    </ul>

    <div class="mt-3 grid gap-3 lg:grid-cols-12">
      <section id="upit" class="scroll-mt-6 rounded-[var(--radius-l)] border border-line p-[clamp(20px,4vw,48px)] lg:order-last lg:col-span-7">
        <h2 class="text-step-3">{{ c.contact.formTitle }}</h2>
        <p class="mt-2 max-w-[52ch] text-ink-muted">{{ c.contact.formText }}</p>
        <InquiryForm class="mt-8" />
      </section>

      <div class="flex flex-col gap-3 md:grid md:grid-cols-2 lg:col-span-5 lg:flex">
        <section class="on-photo relative flex min-h-[360px] flex-1 items-end overflow-hidden rounded-[var(--radius-l)] text-on-photo">
          <Scene name="airport" alt="" position="60% 80%" />
          <div class="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(0deg,rgb(0_0_0/.8)_0%,rgb(0_0_0/.45)_50%,rgb(0_0_0/0)_85%)]" aria-hidden="true" />
          <div class="relative w-full p-6 sm:p-7">
            <h2 class="text-step-2 leading-tight">{{ c.contact.airport }}</h2>
            <ul class="mt-4 grid gap-2 border-t border-on-photo/25 pt-4 text-[0.9375rem]">
              <li v-for="a in c.contact.airportItems" :key="a" class="flex items-start gap-2.5">
                <svg viewBox="0 0 16 16" class="mt-1 size-3.5 shrink-0" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                <Rich :text="a" />
              </li>
            </ul>
          </div>
        </section>

        <section class="rounded-[var(--radius-l)] bg-surface p-6 sm:p-7">
          <h2 class="text-step-1 font-medium">{{ c.contact.officeTitle }}</h2>
          <dl class="mt-4 text-[0.9375rem]">
            <div class="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line py-3">
              <dt class="text-ink-muted">{{ c.contact.office }}</dt>
              <dd><span class="tbd" :data-tbd="c.tbd">{{ contact.address }}</span></dd>
            </div>
            <div class="flex flex-wrap justify-between gap-x-6 gap-y-1 border-y border-line py-3">
              <dt class="text-ink-muted">{{ c.contact.hours }}</dt>
              <dd class="tnum"><span class="tbd" :data-tbd="c.tbd">{{ contact.hours[lang] }}</span></dd>
            </div>
          </dl>
          <a :href="contact.mapUrl" target="_blank" rel="noopener" class="btn btn-light mt-5">{{ c.contact.map }} ↗</a>
        </section>
      </div>
    </div>
  </div>
</template>
