<script setup lang="ts">
import { checklist } from '~/data/fleet'
import type { IconName } from '~/utils/icons'

// The 40 points in four white cards (exterior · interior · mechanical · documents).
const { lang } = useSite()
const icons: IconName[] = ['car-profile', 'steering-wheel', 'gear-six', 'clipboard-text']
let n = 0
const groups = checklist.map(g => ({ ...g, items: g.items.map(it => ({ ...it, n: ++n })) }))
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <section
      v-for="(g, gi) in groups" :key="g.group.sr" v-reveal="gi * 70"
      class="rounded-[var(--radius-m)] bg-surface p-5 shadow-[var(--shadow-1)] ring-1 ring-line/70 sm:p-6"
    >
      <div class="flex items-center justify-between gap-3">
        <span class="flex size-11 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink"><Icon :name="icons[gi] ?? 'check-circle'" class="size-6" /></span>
        <span class="tnum font-[family-name:var(--font-display)] text-[1.5rem] font-bold leading-none text-line">{{ String(g.items[0]!.n).padStart(2, '0') }}–{{ g.items.at(-1)!.n }}</span>
      </div>
      <h3 class="mt-4 text-step-1 font-semibold">{{ g.group[lang] }}</h3>
      <ol class="mt-3">
        <li v-for="it in g.items" :key="it.n" class="grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-2 border-t border-line py-2.5 text-[0.875rem]">
          <span class="text-[0.75rem] text-ink-muted tnum">{{ String(it.n).padStart(2, '0') }}</span>
          <span>{{ it[lang] }}</span>
          <Icon name="check" class="size-4 translate-y-[3px] text-success" />
        </li>
      </ol>
    </section>
  </div>
</template>
