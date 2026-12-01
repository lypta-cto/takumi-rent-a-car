/**
 * Once-only "entered the viewport" flag for section animations that never hide content without JS.
 * `armed` turns true only on the client, with motion allowed, for elements still below the fold;
 * style the hidden state with `armed && !seen` so SSR / no-JS / reduced motion show the final state.
 */
export function useSeen(rootMargin = '0px 0px -12% 0px') {
  const el = ref<HTMLElement>()
  const armed = ref(false)
  const seen = ref(false)
  let io: IntersectionObserver | undefined
  onMounted(() => {
    if (!el.value || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.value.getBoundingClientRect().top < window.innerHeight * 0.85) return
    armed.value = true
    io = new IntersectionObserver((es) => {
      if (es.some(e => e.isIntersecting)) { seen.value = true; io?.disconnect() }
    }, { rootMargin })
    io.observe(el.value)
  })
  onBeforeUnmount(() => io?.disconnect())
  /** true while the element should show its "before" state */
  const hidden = computed(() => armed.value && !seen.value)
  return { el, hidden, seen }
}
