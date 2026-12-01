<script setup lang="ts">
// Inline Phosphor icon (SVG markup from app/utils/icons.ts). Decorative by default; pass `label` to name it.
import { icons, type IconName } from '~/utils/icons'

const props = defineProps<{ name: IconName, label?: string }>()
const svg = computed(() => icons[props.name].replace('<svg ', `<svg width="100%" height="100%" ${props.label ? `role="img" aria-label="${props.label}"` : 'aria-hidden="true" focusable="false"'} `))
</script>

<template>
  <span class="inline-flex shrink-0 [&>svg]:block" v-html="svg" />
</template>
