---
version: 3
name: Takumi — rent a car Beograd
description: "Asfalt i mesing" (decembar 2026). Klijent je izabrao rentacar-belgrade.com kao uzor strukture (video hero, katalog vozila sa cenom „od X € / dan", koraci, zašto mi, FAQ, plutajuća kontakt dugmad). Uzeta je samo struktura — boje, font, ikone, tekst i slike su naši. Grafit + topli papir + mesing iz Takumi logotipa, Barlow (pismo saobraćajnih tabli), Phosphor ikone.

colors:
  ground: "#F4F2EC"        # topli papir — svetle sekcije
  surface: "#FFFFFF"       # kartice
  ink: "#16181B"           # grafit — tekst, tamna dugmad
  ink-muted: "#5B5F66"     # 5.6:1 na ground
  line: "#E2DFD6"
  accent: "#C9A04A"        # mesing iz logotipa — SAMO kao podloga, tekst na njoj je ink
  on-accent: "#16181B"
  accent-ink: "#84631C"    # mesing kao tekst na svetlom (4.9:1) — cene, eyebrow
  accent-soft: "#F1E6CB"   # pločice ikona, pod ispod vozila
  field: "#16181B"         # grafitne sekcije, header, footer
  field-2: "#202327"       # kartice na grafitu
  on-field: "#F2EFE7"
  muted-on-field: "#A2A6AC"
  wash: "#0B0C0E"          # preliv preko videa/fotografije
typography:
  display: "Barlow Semi Condensed 600/700 — VERZAL naslovi (h1 step-5 46–104px, sekcije step-3), cene"
  text: "Barlow 400/500/600 — telo, UI, dugmad"
  why: "Barlow je rađen po kalifornijskim saobraćajnim tablama i tablicama — put, vozilo, jasno čitanje u prolazu. Nije 'AI default' grotesk (Inter/Geist/Manrope), uži rez daje verzalnim naslovima automobilski ton bez trkačkog kiča. Self-host preko @nuxt/fonts, latin + latin-ext (č ć š ž đ)."
  tracking: { display: "-0.01em", caps: "0.08em" }
  leading: { display: 1.04, title: 1.2, text: 1.55 }
icons: "Phosphor (MIT) — duotone za sadržaj, regular za UI glifove (strelice, meni, x). Uvoz kao ?raw SVG kroz app/utils/icons.ts + <Icon name>. Bez ručno crtanih stroke ikona i emoji."
shape:
  radius: { s: 10px (dugmad, inputi, čipovi), m: 16px (kartice), l: 22px (veliki blokovi) }
  shadow: { 1: "kartice", 2: "hover / plutajuće" }
layout:
  container: 1280px, gutter clamp(16px, 3vw, 40px), sekcije clamp(88px, 10vw, 152px)
  header: 76px; na početnoj fixed i providan preko videa, posle 24px skrola grafit; na ostalim stranama sticky grafit
motion:
  hero: stepenasto podizanje (opacity + translateY, --d kašnjenja), video lagani push-in
  band: mesingana traka koja beskonačno klizi (marquee) ispod heroja
  cards: hover podizanje + auto klizne napred (translate -10px, scale 1.04)
  steps: isprekidana linija scaleX + koraci jedan za drugim kad uđu u ekran (useSeen)
  why: auto ulazi sa strane
  faq: harmonika preko grid-rows
  float: kontakt dugmad (WhatsApp/Viber/telefon) uleću sa desne strane
  pravilo: sve samo pod prefers-reduced-motion: no-preference; bez JS sadržaj je vidljiv (useSeen „armed" obrazac, v-reveal)
---

# Takumi — pravila (v3)

- Uzor: rentacar-belgrade.com, samo **struktura**. Nikad njihov tekst, logo, fotografije, narandžasta, Inter.
- Flota: 8 vozila (Aygo X, Rio, 207, Corolla, Prius, C3 Aircross, Passat Variant, BMW 3 Touring), klase
  ekonomična / srednja / krosover / karavan. Bez japanskog pozicioniranja.
- Mesing je uvek podloga sa grafitnim tekstom (dugme, traka, plutajuća dugmad); kao tekst na svetlom samo accent-ink.
- Kartica vozila (OfferCard): klasa + godište · izrezano vozilo na mekom mesinganom podu · naziv · „od X € / dan" ·
  čipovi menjač/gorivo/sedišta · tamno dugme koje na hover postaje mesing. Cela kartica je link.
- Cenovnik (klijent, 1.12.2026): Passat 60/48/40/33, Prius 55/45/38/30, Rio 40/35/30/27, Aygo X 35/30/25/20 €
  po danu za 1–5 / 6–15 / 16–30 / 31+ dana; depozit od 200 €. Ostala vozila „Na upit". Podaci u `data/fleet.ts`
  (`rates`, `tiers`, `deposit`). Kartice pokazuju najnižu cenu („od X € / dan · 31+ dan").
- Kalkulator (`PriceCalculator`): vozilo + datumi → dani, razred, cena po danu, ukupno, ušteda, depozit, WhatsApp poruka
  sa obračunom. Na početnoj, na stranici vozila (fiksno vozilo) i na Uslovima. Valuta EUR/RSD/USD (`CurrencySwitch`,
  cookie `currency`) menja sve cene na sajtu; kurs u `data/currency.ts`, RSD/USD su informativni.
- Nepoznate činjenice (telefon, adresa, gorivo, osiguranje, kurs) idu kao `[[…]]` → oznaka „potvrditi".
- Bez: lažnih recenzija/brojki, gradijenata osim preliva preko fotografije i blagog mesinganog sjaja u footeru,
  emoji, Inter i ostalih AI default groteska.
- Arhiva: v1 (Archivo, crno-belo, Horizone struktura) je tag `v1` u gitu; bydrive /v2 eksperiment je uklonjen.
