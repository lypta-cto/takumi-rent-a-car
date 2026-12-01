---
version: 3
name: Takumi — rent a car Beograd
description: Fotografijom vođen prezentacioni sajt po strukturi Horizone (Framer). Beli prostor, izrezana vozila na svetlo sivoj, jedno pismo (Archivo: Expanded za naslove, normalna širina za tekst), crne pill akcije, zaobljeni okviri. Takumi identitet nose Beograd/aerodrom na fotografijama i interaktivni pregled od 40 tačaka.

colors:
  ground: "#FFFFFF"
  surface: "#F3F3F2"      # kartice vozila, pločice, kartice sa brojkama
  ink: "#111111"
  ink-muted: "#62656A"
  line: "#E4E4E2"
  accent: "#111111"       # akcija = crna pill dugmad
  on-accent: "#FFFFFF"
  field: "#111111"        # footer i tamne kartice
  on-field: "#F3F3F2"
  muted-on-field: "#A3A6AB"
  line-on-field: "rgba(255,255,255,0.14)"
  success: "#1E7A55"      # kvačice pregleda
  warning: "#7E560C"      # oznake [[potvrditi]]
typography:
  family: "Archivo (Omnibus-Type, SIL OFL; Google preko @nuxt/fonts, self-host /_fonts; jedan varijabilni fajl wdth 100–125 × wght 400–500, subseti latin + latin-ext = č ć š ž đ)"
  why: "Expanded (wdth 125) na naslovima i velikim brojkama je registar automobilske tipografije — širok, miran, precizan, bez trkačkog ili 'tech' tona; normalna širina je tiha i čitljiva na 13px. Zamenio Host Grotesk (klijent: 'previše liči na AI'); odbijeni Geologica, Funnel, Commissioner (opet generički grotesk), Newsreader (serif naslov = drugi AI trend, ne automobilski), Panchang (previše stilizovan, trkački)."
  instances: { display: "Expanded 400 — h1, h2 (step-3+), .wide brojke", display-strong: "Expanded 500 — cene (.wide + font-medium)", text: "400 — telo, h3, mali h2", strong: "500 — model, dugmad, UI naglasak" }
  width: { display: "125% (--font-stretch-display): h1/h2 i klasa .wide", text: "100% (--font-stretch-text): sve ostalo; h1/h2/h3 sa text-step--1..2 se automatski vraćaju na 100%" }
  scale: { step--1: 13px UI, step-0: 15-16 telo, step-1: 17-19 naslov kartice, step-2: 22-28, step-3: 24-38 sekcija, step-4: 30-56, step-5: 28-72 hero (28 na 390px drži h1 u dva reda) }
  tracking: { display: "-0.012em (Expanded — skoro bez negativnog)", title: "-0.01em", text: "0", caps: "0.06em" }
  leading: { display: 1.06, title: 1.2, text: 1.55 }
  figures: "tnum (tabular-nums) za cene i tabele — Archivo ima tabularne cifre; ≥ nije u fontu (pada na Helvetica/Arial) — u copy-ju radije 'min. 4 mm'"
  rule: "širina, težina i tracking naslova su u @layer base — za velike brojke koristi .wide (ne tracking-[…]); tracking-* utility na naslovu i dalje pobeđuje"
shape:
  radius: { frame: 20px (hero, footer, banner), card: 14px, input: 10px, pill: 999px }
  shadow: { float: "0 1px 3px rgba(0,0,0,.18), 0 24px 48px -28px rgba(0,0,0,.45)" }  # samo forma preko heroja
layout:
  container: 1360px, gutter clamp(16px, 3vw, 40px), frame inset 8px od ivice ekrana
  grid: 4 kolone kartica (desktop), 2 (tablet), 1.15 horizontalni skrol (mobilni katalog na početnoj)
motion:
  hover: 160ms ease-out (boja, scale 1.02 slike vozila)
  press: scale .98, 140ms
  reveal: opacity + translateY(12px), 560ms cubic-bezier(.22,1,.36,1)
---

# Takumi — v3 (decembar 2026): raspored po bydrive (Framer) šablonu

Luka je tražio 1:1 rekreaciju https://bydrive.framer.website/landing-page-rent-modern-v.2 sa Takumi slikama
(snimci u references/bydrive/). Preuzeta je struktura i ritam, ne tekst, logo ni fotografije:
beli header (logo · centrirani bold linkovi · pretraga + meni), hero sa fotografijom i belim prelivom
odozgo + crni naslov + kartica pretrage, red sivih modela, 3×2 foto kartice modela, 3 visoke kartice sa
staklenim tekstom, kartice pitanja u formatu recenzija (bez izmišljenih recenzija), 3 vodiča, mapa
(učitava se tek na klik — GDPR) + kontakt kartice, CTA sa lukom, sivi footer red.
Tipografija: Archivo normalne širine, naslovi 800 (Inter iz šablona je zabranjen), sekundarni tekst #5E7179,
dugmad i kartice 10–12px radius. Fotografije modela/heroja su kompozicije (izrez Takumi vozila na
zamućenoj sceni iz Beograda) — `public/images/comp/`, generator: scratchpad make.py; zameniti pravim
fotografijama klijenta.

# Takumi — pravila (v2, delimično zamenjeno gore)

- Fotografija nosi sajt: hero (Beograd u sumrak), aerodrom, grad, put. Vozila uvek izrezana, okrenuta
  levo, isti kadar, na `surface`.
- Kartica vozila: oznaka klase (verzal 12px, tracking .06em, muted) · model 19px/500 · menjač · pogon ·
  slika · „Od X € / dan” + crni krug sa strelicom. Cela kartica je link.
- Forma upita preklapa dno heroja (bela kartica, `float` senka), šalje WhatsApp poruku.
- Navigacija: logo levo, centralna pill navigacija (staklo na heroju, siva na ostalim stranama), desno
  SR/EN i WhatsApp pill — vidljivo i na mobilnom.
- Pregled 40 tačaka: vozilo sa numerisanim tačkama (hotspot), dodir otvara šta se proverava.
- Bez: Inter i ostalih 'AI default' groteska (Host Grotesk, Geist, Satoshi, Manrope…), gradijenata osim tamnog preliva preko fotografije radi čitljivosti, popusta, lažnih
  recenzija/logoa, japanskih motiva, emoji.
