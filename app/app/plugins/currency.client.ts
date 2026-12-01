import { isCurrency } from '~/data/currency'

// Restores the visitor's currency (EUR / RSD / USD) after hydration and remembers changes. Kept in localStorage,
// not a cookie, so server-rendered pages stay identical for everyone and cacheable (see useCurrency).
const KEY = 'currency'

export default defineNuxtPlugin((nuxtApp) => {
  const currency = useCurrency()
  const read = () => {
    try {
      const v = localStorage.getItem(KEY)
      if (isCurrency(v)) return v
    }
    catch { /* storage blocked */ }
    // one-time migration from the old cookie
    const m = document.cookie.match(/(?:^|;\s*)currency=([A-Z]{3})/)
    return m && isCurrency(m[1]) ? m[1] : null
  }
  nuxtApp.hook('app:suspense:resolve', () => {
    const saved = read()
    if (saved && saved !== currency.value) currency.value = saved
    watch(currency, (v) => {
      try { localStorage.setItem(KEY, v) }
      catch { /* storage blocked */ }
    })
  })
})
