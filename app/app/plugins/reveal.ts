/**
 * v-reveal — scroll reveal that never hides content by default.
 * Visible without JS, with reduced motion, on back/forward navigation, and for anything already on
 * screen. Only elements below the fold rise in once (12px, --dur-slow, --ease-out). Focus reveals at once.
 * Usage: <section v-reveal> · stagger: v-reveal="i * 60"
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (!('IntersectionObserver' in window)) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (window.history.state?.scroll) return
      requestAnimationFrame(() => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
        const delay = Number(binding.value ?? 0)
        const show = () => {
          el.style.transition = `opacity var(--dur-slow) var(--ease-out) ${delay}ms, transform var(--dur-slow) var(--ease-out) ${delay}ms`
          el.style.opacity = '1'
          el.style.transform = 'none'
          io.disconnect()
          el.removeEventListener('focusin', show)
        }
        el.style.opacity = '0'
        el.style.transform = 'translateY(12px)'
        const io = new IntersectionObserver(entries => entries.some(e => e.isIntersecting) && show(), { rootMargin: '0px 0px -6% 0px' })
        io.observe(el)
        el.addEventListener('focusin', show)
      })
    },
  })
})
