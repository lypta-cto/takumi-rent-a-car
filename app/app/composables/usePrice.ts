import { fleet, tiers, tierIndex, deposit, type Car } from '~/data/fleet'
import { currencies, formatMoney, isCurrency, type Currency } from '~/data/currency'

/** Whole rental days between two ISO dates (same day = 1, return before pickup = 0). */
export function daysBetween(from: string, to: string) {
  if (!from || !to) return 0
  const d = Math.round((Date.parse(to) - Date.parse(from)) / 86400000)
  return d < 0 ? 0 : Math.max(1, d)
}

/** Shared currency choice (cookie, so SSR and client agree) + price helpers for the calculator. */
export function useCurrency() {
  const currency = useCookie<Currency>('currency', { default: () => 'EUR', sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 })
  if (!isCurrency(currency.value)) currency.value = 'EUR'
  return currency
}

export function usePrice() {
  const { lang } = useSite()
  const currency = useCurrency()
  const money = (eur: number) => formatMoney(eur, currency.value, lang.value)

  const quote = (car: Car | undefined, days: number) => {
    if (!car?.rates || days < 1) return null
    const tier = tierIndex(days)
    const perDay = car.rates[tier]
    return { tier, perDay, total: perDay * days, saving: car.rates[0] * days - perDay * days }
  }

  const tierLabel = (i: number) => {
    const t = tiers[i]!
    const d = lang.value === 'en' ? 'days' : 'dana'
    return t.max === Infinity ? `${t.min}+ ${d}` : `${t.min}–${t.max} ${d}`
  }

  return { currency, currencies: Object.keys(currencies) as Currency[], money, quote, tierLabel, tiers, deposit, priced: fleet.filter(f => f.rates) }
}
