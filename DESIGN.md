---
version: 3.1
name: Takumi — rent a car Beograd
description: "Teget i zlato" (decembar 2026). Klijent je izabrao rentacar-belgrade.com kao uzor strukture (hero sa vozilom, katalog vozila sa cenom „od X € / dan", kalkulator, koraci, zašto mi, FAQ, plutajuća kontakt dugmad). Uzeta je samo struktura — boje, font, ikone, tekst i slike su naši. Teget sa vizit karte + topli papir + zlato iz Takumi logotipa, Instrument Sans, Phosphor ikone. Bez „pregleda u 40 tačaka" (klijent tražio da se izbaci, 1.12.2026). Telefoni sa vizit karte: +381 67 7742 552 i +381 67 773 5237 (oba WhatsApp + Viber).

colors:
  ground: "#F4F2EC"        # topli papir — svetle sekcije
  surface: "#FFFFFF"       # kartice
  ink: "#111A2E"           # teget-crna — tekst, tamna dugmad
  ink-muted: "#556078"     # 5.6:1 na ground
  line: "#E0DED6"
  accent: "#C9A04A"        # zlato iz logotipa — SAMO kao podloga, tekst na njoj je on-accent
  on-accent: "#0F1C36"
  accent-ink: "#84631C"    # zlato kao tekst na svetlom (4.9:1) — cene, eyebrow
  accent-soft: "#F1E6CB"   # pločice ikona, pod ispod vozila
  field: "#0F1C36"         # teget sekcije, header, footer (vizit karta)
  field-2: "#18294A"       # kartice na tegetu
  on-field: "#F2EFE7"
  muted-on-field: "#A3AEC2" # 7.6:1 na field
  wash: "#070E1C"          # preliv preko fotografije
typography:
  display: "Instrument Sans 600 — naslovi normalnim slovima (h1 step-5 40–76px, sekcije step-3 30–46px), poslednja reč u zlatu"
  text: "Instrument Sans 400/500/600 — telo, UI, dugmad"
  why: "Miran, blago uzan grotesk — elegantniji od saobraćajnog Barlow-a, klijent tražio lepši font. Self-host preko @nuxt/fonts, latin + latin-ext (č ć š ž đ)."
  tracking: { display: "-0.025em", caps: "0.08em" }
  leading: { display: 1.08, title: 1.2, text: 1.55 }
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
