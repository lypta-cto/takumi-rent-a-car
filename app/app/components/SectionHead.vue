<script setup lang="ts">
// Section head (v3): brass eyebrow, UPPERCASE title, muted text; optional action on the right (slot).
const props = withDefaults(defineProps<{
  title: string
  text?: string
  eyebrow?: string
  level?: 'h1' | 'h2'
  inverse?: boolean
  center?: boolean
}>(), { text: undefined, eyebrow: undefined, level: 'h2', inverse: false, center: false })
const { rich } = useSite()
</script>

<template>
  <div class="flex flex-wrap items-end gap-x-8 gap-y-5" :class="props.center ? 'justify-center text-center' : 'justify-between'">
    <div class="max-w-[44rem]" :class="props.center ? 'mx-auto' : ''">
      <p v-if="props.eyebrow" v-reveal class="eyebrow" :class="props.center ? 'justify-center' : ''">{{ props.eyebrow }}</p>
      <component :is="props.level" v-reveal class="text-step-3 uppercase" :class="props.eyebrow ? 'mt-3' : ''">{{ props.title }}</component>
      <p
        v-if="props.text" v-reveal class="mt-3 max-w-[52ch]"
        :class="[props.inverse ? 'text-muted-on-field' : 'text-ink-muted', props.center ? 'mx-auto' : '']" v-html="rich(props.text)"
      />
    </div>
    <slot />
  </div>
</template>
