# Reference — takumi

Uhvaćeno 17.10.2026 (`capture-refs.mjs`, desktop 1440 + mobile 390). Prvi pokušaj polestar.com je dao
stranu za izbor regiona, pa je uhvaćen model (Polestar 4); teenage.engineering naslovna je izlog
prodavnice, pa su uhvaćeni katalog (`/products`) i detalj proizvoda (`/products/op-1`).

## polestar — „fotografija automobila na mirnoj pozadini i suzdržana tipografija"
`polestar/` · polestar.com/global/polestar-4

- **Tipografija:** jedno pismo (vlastiti grotesk „Unica"), **samo težina 400** — hijerarhija isključivo
  veličinom. Skala je mala i retka: 12 / 16 / 20 / 30–32 / 72 px. Naslovi sekcija 32px sa trackingom
  −1.28px (−0.04em), leading 1.06. Telo 16/18px, tracking −0.3px. Nema boldova, nema verzala.
- **Boje:** gotovo bez boje. Pozadina `#F0F0F0` (topla siva, ne bela) dominira; crna `#000` za tekst i
  noćne sekcije; bela za kartice. Sekundarni tekst = ista boja na 60% opacity. Nijedan akcent na
  stranici — CTA je crni pravougaonik ili crni okvir 1px.
- **Fotografija:** auto u 3/4 pogledu, malen u kadru, **na istoj sivoj kao pozadina strane** — slika i
  strana se stapaju, auto „stoji" u praznini. Puno vazduha oko objekta (auto zauzima ~40% širine kolone).
  Druga vrsta: pejzaž sa autom kao detaljem, bez teksta preko.
- **Kompozicija:** kratki tekst (2–3 rečenice, 16–20px) levo, objekat desno; brojke kao velike vrednosti
  (32px) sa tankim linijama ispod i sitnom oznakom (12px) — „400 V / Battery architecture".
- **Oblik:** radius 0 (osim krugova), linije 1px `rgba(0,0,0,.15)`. Senke nema.
- **Motion:** samo boja/opacity 0.15–0.2s; video u heroju.
- **Prenosivo:** jedno pismo u jednoj težini; objekat na pozadini iste boje kao strana; specifikacija kao
  „vrednost + linija + oznaka"; ničega u akcent-boji osim ako baš mora.
- **Identitet (ne diramo):** Unica pismo, „Polestar" wordmark, njihove fotografije, kombinacija belo
  vozilo + vulkanski pejzaž, narandžaste strelice iz menija regiona.

## linear — „preciznost razmaka i prikaz detalja kao lista tačaka"
`linear/` · linear.app

- **Razmaci:** sistem na 4px (4, 6, 8, 12, 16, 24, 32). Gapovi u listama 4–8px, između blokova 32px,
  između sekcija ~160px. Sve poravnato na istu levu ivicu; dve kolone teksta (naslov levo, opis desno
  od ~50%).
- **Lista tačaka:** feature-blokovi kao **tri kolone sitnih stavki** (13px, siva 60%) sa strelicom
  „→" — „Linear Agent →, Triage →"; tri principa („Purpose-built / Powered by agents / Designed for
  speed") kao kratki naslovi 13–14px sa dve linije opisa ispod, ne kao kartice. Changelog kao vremenska
  linija sa tačkama na horizontalnoj liniji i datumom ispod.
- **Tipografija:** 13–15px za UI tekst, 48px za naslove sekcija sa trackingom −0.022em; težina 510
  (između regular i medium). Tekst u 3 nivoa sive (`#F7F8F8`, `#8A8F98`, `#62666D`).
- **Linije:** 1px `rgba(255,255,255,.08)` — gotovo nevidljive, organizuju bez kutija.
- **Motion:** 0.1–0.16s, `cubic-bezier(0.25,0.46,0.45,0.94)` — brzo i kratko.
- **Prenosivo:** 4px mreža; detalji kao poravnate liste sitnih stavki u kolonama, ne kartice; tri nivoa
  sive za hijerarhiju; linije umesto kutija; numerisani/vremenski niz kao tačke na liniji.
- **Identitet (ne diramo):** tamna tema sa ljubičastim sjajem, Inter (ionako na zabrani), screenshoti
  njihovog proizvoda, logo.

## teenage-products + teenage-detail — „tehnički, katalog-pristup prikazu proizvoda" (za Flotu)
`teenage-products/`, `teenage-detail/` · teenage.engineering/products, /products/op-1

- **Katalog:** proizvodi fotografisani **frontalno ili odozgo, isti ugao i ista svetla**, na sivoj
  `#E5E5E5`/`#F0F0EF`, poređani u mrežu jednakih polja sa tankim razdelnicima (ne kartice — ćelije
  tabele). Ime proizvoda malim slovima.
- **Detalj:** naslov-rečenica malim slovima („the beauty of evolution."), ogroman proizvod na sivoj,
  zatim **dugačka centrirana lista promena verzalom 9px** (100 stavki!) — lista *je* dokaz pažnje.
  Na dnu: „specifications" blok u 4 kolone — kategorija (audio input / output / dimensions) pa vrednosti,
  sitno, kao tehnički list.
- **Tipografija:** vlastiti grotesk u težinama **100 i 300** (veoma tanko), 13 / 19 / 26 / 40 / 53 px,
  malim slovima. Kontrast tankog pisma i masivnog objekta.
- **Boje:** sive (`#F0F0EF`, `#E5E5E5`, `#D0D1D2`), crna; boja dolazi samo od samih proizvoda
  (narandžasta dugmad). Link plav `#0071BB`.
- **Prenosivo:** isti ugao/svetlo za svaki objekat (konzistentnost kataloga); mreža ćelija sa linijama
  umesto kartica; spec-list u kolonama kao tehnički dokument; duga lista kao vizuelni dokaz pažnje.
- **Identitet (ne diramo):** te-20/te-40 pisma, ikone u meniju (cvet, kutija, lupa), „TO" znak,
  japanski tekst u uglu, njihova dugmad u boji.

## Zajednički imenitelji
1. **Objekat je junak, na sivoj podlozi iste boje kao strana** (Polestar, TE) — mirno, bez scene.
2. **Hijerarhija bez boldova i bez boje** — veličina, siva u 2–3 nivoa, tanke linije.
3. **Detalj kao lista/tabela**, ne kao kartice sa ikonama (Linear kolone, TE spec-list, Polestar vrednost+oznaka).
4. **Linije 1px niskog kontrasta organizuju prostor; nema senki, nema zaobljenih kartica.**
5. **Kratko, brzo kretanje** (0.1–0.2s), bez spektakla.

## Tenzije
- Linear je tamna tema, Polestar/TE svetle → Takumi ide **svetlo** (aerodrom, dnevno svetlo, telefon na suncu); od Lineara uzimamo samo sistem razmaka i liste.
- TE je razigran (tanko pismo, mala slova, šala u tekstu) — Takumi je „precizan i miran": uzimamo katalog-disciplinu, ne humor.
- Sve tri reference nemaju akcent; rent-a-car mora imati jasno vidljivu akciju (rezervacija) → jedan akcent, upotrebljen samo za akciju.

## Anti-reference (iz briefa)
- **Veliki slider sa automobilom** → hero nema karusel; jedan statičan kadar ili nijedan.
- **Grid auta sa crvenim „Rezerviši"** → flota kao katalog-ćelije bez dugmeta po kartici; rezervacija iz detalja ili forme, akcent nije crven.
- **Stock fotke ključeva u ruci** → nikakve „emotivne" stock fotke; samo vozila (placeholder) i dokumenti (checklista).
- **Japanski kliše** (sakura, tori, kist, crveno sunce) i **trkački stil** → nikakva ornamentika; „japansko" se pokazuje kroz preciznost i proces, ne kroz motive.
