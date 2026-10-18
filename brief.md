# Brief — takumi

> Izvučeno iz Lukinog prompta (17.10.2026). Bez oznake = iz prompta; `(pretpostavka)` = Claude-ova odluka.

## 1. Biznis i cilj
- **Ko je klijent i čime se bavi:** Takumi Rent a Car, Beograd. Iznajmljuju isključivo japanske automobile (Toyota, Mazda, Honda, Lexus), oko 25 vozila, sva mlađa od 3 godine. Porodična firma od 2016, kancelarija na Novom Beogradu.
- **Šta ga razlikuje:** ime znači „majstor zanata”; svako vozilo se pre predaje proverava po checklisti od 40 tačaka i klijent dobija potpisanu checklistu. Dostava na aerodrom Nikola Tesla 24/7 bez doplate. Bez depozita za Lexus klijente sa karticom. Samo japanska flota, sva vozila < 3 godine.
- **Tip sajta:** **prezentacioni** (Luka, 17.10.): predstavlja firmu, flotu i uslove; bez sistema za rezervacije.
- **Primarna akcija:** upit za rezervaciju — kratka forma (datumi, lokacija preuzimanja, klasa vozila) koja otvara WhatsApp sa popunjenom porukom (bez backenda).
- **Sekundarne akcije:** brzi upit preko WhatsApp-a; poziv (pretpostavka).
- **Metrika:** broj poslatih rezervacija i WhatsApp upita (pretpostavka).
- **Rok / faze:**

## 2. Publika
- **Ko dolazi:** poslovni ljudi i turisti koji sleću u Beograd; dijaspora leti. Često sa telefona, na aerodromu ili pre puta (pretpostavka).
- **Prvo pitanje:** „Da li me auto čeka na aerodromu, šta tačno plaćam i u kakvom je stanju?” (pretpostavka, iz zabrinutosti ispod)
- **Šta ih brine:** skrivena doplata, stanje vozila, čekanje na aerodromu.

## 3. Ton brenda
| Jeste | Nije |
|---|---|
| precizan | agresivno prodajni |
| miran | „akcija -30%!” |
| pouzdan | japanski kliše: sakura, tori kapije, kist fontovi, crveno sunce |
| japanska pažnja prema detalju | trkački / Initial D stil |

- **Kao osoba:** majstor koji ti pre predaje ključeva pokaže šta je proverio, tačku po tačku (pretpostavka).
- **Slogan / ključne reči:** „Takumi” = majstor zanata; checklista od 40 tačaka.

## 4. Stranice i sadržaj
| Stranica | Svrha | Sadržaj koji postoji | Šta fali |
|---|---|---|---|
| Početna | ubediti i odvesti na rezervaciju | činjenice iz prompta | fotke, cene „od”, kontakti |
| Flota | pregled po klasi + detalj vozila (filter po klasi) | marke | tačan spisak modela, specifikacije, cene po klasi → `[[potvrditi]]` |
| Kako funkcioniše | proces od rezervacije do vraćanja + checklista 40 tačaka | postojanje checkliste | 40 stavki checkliste → predlog Claude-a `[[potvrditi]]` |
| Uslovi i cene | transparentne cene, depozit, osiguranje, gorivo, km | dostava 24/7 bez doplate; Lexus bez depozita uz karticu | sve ostale cifre → `[[potvrditi]]` |
| Kontakt | adresa, telefon, WhatsApp, mapa | Novi Beograd | tačna adresa, brojevi, radno vreme → `[[potvrditi]]` |

- **Dokazi koji su stvarni:** od 2016, ~25 vozila < 3 godine, 40-tačkasta checklista, dostava 24/7. Nema recenzija, logoa partnera ni brojki o klijentima — ne izmišljati.
- **Forme / integracije:** rezervaciona forma (datumi, lokacija, klasa); WhatsApp link (`wa.me`). Slanje forme: (pretpostavka) mejl preko serverske rute Nuxt-a, backend kasnije `[[potvrditi]]`.

## 5. Reference (šta tačno volim)
1. **URL:** https://www.polestar.com
   - **Šta volim:** fotografija automobila na mirnoj pozadini i suzdržana tipografija.
2. **URL:** https://linear.app
   - **Šta volim:** preciznost razmaka i način na koji prikazuju detalje kao listu tačaka.
3. **URL:** https://teenage.engineering
   - **Šta volim:** tehnički, katalog-pristup prikazu proizvoda — za stranicu Flota.

## 6. Anti-reference (šta NE želim)
- Tipični rent-a-car šabloni: veliki slider sa automobilom.
- Grid automobila sa crvenim „Rezerviši” dugmićima.
- Stock fotke ključeva u ruci.

## 7. Postojeći asseti
- **Logo:** nema — napraviti tekstualni logo.
- **Boje brenda:** nema — slobodne.
- **Fontovi brenda:** nema — slobodni.
- **Fotografije / video:** nema — jasno označeni placeholderi koje Luka menja.
- **Ilustracije / ikone:** nema.
- **Postojeći sajt:** nema (pretpostavka).

## 8. Stack
- **Framework:** Nuxt 4 + Tailwind 4 (builder/starter)
- **Hosting / domen:** takumi.rs (pretpostavka) `[[potvrditi]]`
- **CMS ili statičan sadržaj:** statičan; flota u jednom data fajlu (`app/data/fleet.ts`) radi lake izmene (pretpostavka)
- **Ograničenja:** GDPR (self-host fontovi, bez trackera bez pristanka), pristupačnost (pretpostavka)

## 9. Jezik
- **Primarni jezik:** srpski (latinica)
- **Dodatni:** engleski, odmah (pretpostavka — turisti i poslovni ljudi su ciljna publika)
- **Pismo:** latinica
- **Ko piše copy:** Claude piše, klijent odobrava (pretpostavka)

## Pretpostavke (Claude)
- Nema blokirajućih pitanja: biznis, akcija, ograničenja brenda i jezik su jasni iz prompta.
- Domen `takumi.rs`, telefon, WhatsApp broj, adresa, radno vreme, cene po klasi, tačan spisak modela, sadržaj 40 tačaka checkliste → placeholderi `[[potvrditi: …]]`.
- Klase vozila (predlog): Kompakt, Limuzina, SUV, Premium (Lexus), Kombi/7 sedišta — `[[potvrditi]]` prema stvarnoj floti.
- Lokacije preuzimanja u formi: Aerodrom Nikola Tesla, Kancelarija Novi Beograd, Adresa u Beogradu (dostava).
- Engleska verzija od starta (i18n `sr` podrazumevani, `en` pod `/en`).
- Placeholder slike: vidljivo označene (natpis „Fotografija: [model] — zameniti”), u odnosu 3:2, neutralna pozadina, bez lažnih fotografija.
- Stranica Flota: katalog sa filterom po klasi + detalj vozila na `/flota/[slug]`.
