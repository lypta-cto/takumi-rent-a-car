export default {
  // Production origin for canonical/hreflang/og:url/sitemap/JSON-LD (also overrides i18n baseUrl in nuxt.config).
  // takumi.rs was only an assumption and currently shows a registrar parking page — until the client confirms a
  // domain and it points at Vercel, canonicals must point where the site actually lives. [[potvrditi domen]]
  url: 'https://takumi-rent-a-car.vercel.app',
  name: 'Takumi Rent a Car',
  lang: 'sr-Latn',
  description: 'Rent a car Beograd: iznajmljivanje automobila po povoljnim cenama, dostava na aerodrom Nikola Tesla i na adresu u Beogradu, podrška 0–24.',
  ogImage: '/og.jpg',
  skipLabel: 'Preskoči na sadržaj',
  fonts: [
    // Instrument Sans (OFL) — calm, slightly narrow grotesk for headings and text. latin-ext = č ć š ž đ.
    { name: 'Instrument Sans', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'] },
  ] as { name: string, provider?: string, weights?: (number | string)[], styles?: ('normal' | 'italic')[], subsets?: string[], providerOptions?: Record<string, unknown> }[],
}
