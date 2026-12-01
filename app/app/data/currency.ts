/** Display currencies. Prices are set in EUR; RSD and USD are an informative conversion — update the rates here. */
export const currencies = {
  EUR: { rate: 1 },
  RSD: { rate: 117.2 }, // [[potvrditi]] približno srednji kurs NBS, decembar 2026
  USD: { rate: 1.16 }, // [[potvrditi]]
} as const
export type Currency = keyof typeof currencies
export const isCurrency = (x: unknown): x is Currency => typeof x === 'string' && x in currencies

/** € amount → display string in the given currency and locale convention (no decimals; RSD rounded to 10). */
export function formatMoney(eur: number, cur: Currency, lang: 'sr' | 'en') {
  const v = cur === 'RSD' ? Math.round(eur * currencies.RSD.rate / 10) * 10 : Math.round(eur * currencies[cur].rate)
  const n = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'sr-Latn-RS', { maximumFractionDigits: 0 }).format(v)
  if (cur === 'RSD') return `${n} RSD`
  if (cur === 'USD') return `$${n}`
  return lang === 'en' ? `€${n}` : `${n} €`
}
