export default {
  url: 'https://takumi.rs', // [[potvrditi domen]]
  name: 'Takumi Rent a Car',
  lang: 'sr-Latn',
  description: 'Rent a car Beograd: Toyota, Mazda, Honda i Lexus mlađi od tri godine, pregledani u 40 tačaka. Dostava na aerodrom Nikola Tesla 0–24 bez doplate.',
  ogImage: '/og.jpg',
  skipLabel: 'Preskoči na sadržaj',
  fonts: [
    // Archivo (OFL), one variable file: wdth 100 (text) to 125 (Expanded, display), wght 400–900. latin-ext = č ć š ž đ.
    // The width axis is only requested through providerOptions (a family-level `variableAxis` would need subset-font).
    {
      name: 'Archivo', provider: 'google', weights: ['400 900'], styles: ['normal'], subsets: ['latin', 'latin-ext'],
      providerOptions: { google: { experimental: { variableAxis: { wdth: [[100, 125]] } } } },
    },
  ] as { name: string, provider?: string, weights?: (number | string)[], styles?: ('normal' | 'italic')[], subsets?: string[], providerOptions?: Record<string, unknown> }[],
}
