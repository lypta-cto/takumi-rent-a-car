<script setup lang="ts">
const props = withDefaults(defineProps<{ inverse?: boolean }>(), { inverse: false })
const { c } = useSite()
</script>

<template>
  <ol class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
    <li v-for="(s, i) in c.steps.items" :key="s.title" v-reveal="i * 60" class="border-t pt-4" :class="props.inverse ? 'border-line-on-field' : 'border-ink'">
      <p class="text-[0.8125rem] tnum" :class="props.inverse ? 'text-muted-on-field' : 'text-ink-muted'">0{{ i + 1 }}</p>
      <h3 class="mt-6 text-step-1 font-medium">{{ s.title }}</h3>
      <p class="mt-2 max-w-[34ch] text-[0.9375rem]" :class="props.inverse ? 'text-muted-on-field' : 'text-ink-muted'">{{ s.text }}</p>
    </li>
  </ol>
</template>
