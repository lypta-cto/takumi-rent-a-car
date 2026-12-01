import sr from '~/content/sr'
import en from '~/content/en'
import { classes, contact } from '~/data/fleet'
import { formatMoney } from '~/data/currency'

const content = { sr, en }

function escape(s: string) {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[ch]!)
}

/** Copy for the current locale, plus helpers shared by every page. */
export function useSite() {
  const { locale } = useI18n()
  const lp = useLocalePath()
  const lang = computed(() => (locale.value === 'en' ? 'en' : 'sr') as 'sr' | 'en')
  const c = computed(() => content[lang.value])

  /** Text with [[to-confirm]] spans → HTML (our own copy only). */
  const rich = (text: string) =>
    escape(text).replace(/\[\[(.+?)\]\]/g, (_, x: string) => `<span class="tbd${x.length <= 14 ? ' whitespace-nowrap' : ''}" data-tbd="${c.value.tbd}">${x}</span>`)

  const className = (id: string) => classes.find(k => k.id === id)?.[lang.value] ?? id
  const waLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
  const fmtDate = (iso: string) => iso
    // sr: "uto, 3. 11. 2026." (no month-name case to get wrong) · en: "Tue, 3 November 2026"
    ? new Intl.DateTimeFormat(lang.value === 'en' ? 'en-GB' : 'sr-Latn-RS', { weekday: 'short', day: 'numeric', month: lang.value === 'en' ? 'long' : 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
    : '—'

  /** € amount in the visitor's chosen currency (EUR / RSD / USD) and the locale's convention. */
  const currency = useCurrency()
  const eur = (n: number | string) => formatMoney(Number(n), currency.value, lang.value)

  return { c, lang, lp, rich, className, waLink, fmtDate, eur, contact }
}
