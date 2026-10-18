<script setup lang="ts">
// Title + one line of text on the left, optional action on the right (Horizone pattern).
const props = withDefaults(defineProps<{ title: string, text?: string, level?: 'h1' | 'h2', inverse?: boolean }>(), { level: 'h2', inverse: false })
const { rich } = useSite()
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
    <div class="max-w-[44rem]">
      <component :is="props.level" :class="props.level === 'h1' ? 'text-step-4' : 'text-step-3'">{{ props.title }}</component>
      <p v-if="props.text" class="mt-2 text-step-0" :class="props.inverse ? 'text-muted-on-field' : 'text-ink-muted'" v-html="rich(props.text)" />
    </div>
    <slot />
  </div>
</template>
