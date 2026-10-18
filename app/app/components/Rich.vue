<script setup lang="ts">
// Renders copy with [[to confirm]] markers.
const props = withDefaults(defineProps<{ text: string, as?: string }>(), { as: 'span' })
const { rich } = useSite()
</script>

<template>
  <component :is="props.as" v-html="rich(props.text)" />
</template>
