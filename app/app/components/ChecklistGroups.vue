<script setup lang="ts">
import { checklist } from '~/data/fleet'

const { lang } = useSite()
let n = 0
const groups = checklist.map(g => ({ ...g, items: g.items.map(it => ({ ...it, n: ++n })) }))
</script>

<template>
  <div class="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
    <section v-for="(g, gi) in groups" :key="g.group.sr" v-reveal="gi * 60" class="border-t border-ink pt-4">
      <h3 class="flex items-baseline justify-between text-step-1 font-medium">{{ g.group[lang] }} <span class="text-[0.8125rem] font-normal text-ink-muted tnum">{{ g.items[0]!.n }}–{{ g.items.at(-1)!.n }}</span></h3>
      <ol class="mt-4">
        <li v-for="it in g.items" :key="it.n" class="grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-2 border-t border-line py-2.5 text-[0.875rem]">
          <span class="text-[0.75rem] text-ink-muted tnum">{{ String(it.n).padStart(2, '0') }}</span>
          <span>{{ it[lang] }}</span>
          <svg class="size-3.5 translate-y-[2px] text-success" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </li>
      </ol>
    </section>
  </div>
</template>
