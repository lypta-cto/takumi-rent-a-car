# Design direction — takumi

## Inventar subjekta (samo Takumi, ne konkurencija) `[skil: taste-skill — korak 1]`
1. Ime „Takumi” = majstor zanata.
2. Checklista od **40 tačaka** pre svake predaje — klijent dobija **potpisanu** kopiju.
3. Dostava na aerodrom **Nikola Tesla 24/7, bez doplate**.
4. **Bez depozita** za Lexus klijente sa karticom.
5. **Samo japanski**: Toyota, Mazda, Honda, Lexus.
6. Mala, poznata flota: **~25 vozila** — svako se može pokazati pojedinačno.
7. Sva vozila **mlađa od 3 godine**.
8. **Porodična firma od 2016** (deseta godina u 2026).
9. Kancelarija na **Novom Beogradu**.
10. Brzi upit preko **WhatsApp-a**.
11. Publika **sleće** u Beograd; dijaspora leti; brige: skrivena doplata, stanje vozila, čekanje.

## Argument početne strane (tvrdnja → dokaz) `[skil: taste-skill — korak 2]`
| Sekcija | Tvrdnja | Dokaz |
|---|---|---|
| Prvi ekran | Auto vas čeka na izlazu sa aerodroma, pregledan. | Radna forma (datumi, lokacija, klasa) + „24/7 na aerodromu, bez doplate”. |
| Pregled | Stanje ne obećavamo — potpisujemo ga. | 40 tačaka vidljivo, uzorak potpisane checkliste. |
| Cena | Cena koju vidite je cena koju plaćate. | Šta je uključeno / šta nije, pravilo depozita (Lexus + kartica = 0). |
| Flota | 25 vozila, svako sa svojim zapisom. | Katalog po klasi: model, godište, kilometraža, datum poslednjeg pregleda. |
| Dolazak | Od aviona do volana bez čekanja. | Koraci: let → praćenje leta → predaja u dolaznom holu → potpis. |
| Porodica | Mala firma, isti ljudi od 2016. | Činjenice, bez izmišljenih recenzija. |
| Kontakt | Pitanje? Odgovor na WhatsApp-u. | WhatsApp, telefon, adresa `[[potvrditi]]`. |

Nema sekcije bez tvrdnje: nema „zašto mi” kartica, nema recenzija (ne postoje), nema logoa partnera.

## Svet publike — sedam kandidata `[skil: impeccable — new-work koraci 1–2]`
Mehanizam: *svako vozilo pregledano po 40 tačaka i potpisano*. Scena: čovek sleće na Nikolu Teslu, umoran,
sa telefonom u ruci. Kolotečina kategorije: veliki slider auta + grid auta sa crvenim dugmetom; predvidiva
suprotnost: crno-zlatni „Lexus luksuz”. Doslovno čitanje imena (japanski zanat) dobija najviše jedno mesto.

Rangirano po rezonanci (rangirano **pre** bacanja kocke):
1. **Zapisnik o primopredaji vozila** — list sa siluetom auta, numerisanim tačkama, kolonama za čekiranje, potpisom. *Izgled:* bela/siva hartija, crno mastilo, jedna boja za „u redu”. (dokumenti)
2. **Signalizacija dolaznog hola aerodroma** — piktogrami, tabla sa imenom koja te čeka na izlazu. *Izgled:* tamno polje, žuta/bela signalizaciona slova. (signalizacija)
3. **Boarding karta** — polja OD/DO/DATUM/KLASA, perforacija. *Izgled:* bela karta, jedna traka boje. (dokumenti)
4. **Japanski servisni priručnik** — eksplodirani crteži, numerisane oznake, šifre delova (doslovno čitanje imena). *Izgled:* bela, crne linije, plave oznake. (tehnički crtež)
5. **Red vožnje / tabla polazaka** — minuti, tačnost. *Izgled:* tabela, uske cifre. (signalizacija)
6. **Servisna knjižica vozila** — pečatirani unosi, datumi, kilometraža, potpis majstora. *Izgled:* svetla linirana hartija, grafit, plavi pečat. (dokumenti)
7. **Novi Beograd — fasade blokova** — raster prozora, beton. *Izgled:* betonska siva, strogi raster. (arhitektura)

Četiri materijalne porodice (dokumenti, signalizacija, tehnički crtež, arhitektura).

## Bacanje (impeccable `concept-seed`, seed:6bd8c3864839e069)
**Dodeljen: #6 — Servisna knjižica.** Prolazi proveru istinitosti: knjižica je stvarni predmet sveta
vozila i nosi mehanizam (pregled → upis → pečat → potpis).

### Izazivači — fuzija i presuda (osi: prepoznavanje publike, jasnoća proizvoda)
| Izazivač | Fuzija sa Takumijem | Presuda | Šta dodeljeni pravac uzima (disciplina, ne odeća) |
|---|---|---|---|
| Risograf, spot boje na hartiji | Fluo plakati za rent-a-car — razigrano, „nepoklopljeno” | **odbijen** (gubi obe ose: suprotno od „precizan”) | **Dve boje mastila, ni jedna više** — sve je grafit ili pečat-plava. |
| Nixie brojač u laboratoriji | Ključne brojke (40 / 0 RSD / 24/7 / <3 god.) kao stalni brojčanici | **konkurentan** (jasnoća da, prepoznavanje ne) | **Brojke su interfejs**: svaka ključna vrednost ima stalno mesto i ne menja format. |
| Bioluminiscentni plankton | Noćni dolazak, trag kursora | **odbijen** | **Svetli samo aktivno**: pečat-plava samo na trenutnom/aktivnom unosu; sve u mirovanju je grafit. |
| Grad koji spava, nabori | Noćni Beograd kao jorgan | **odbijen** | **Prepoznatljivost kroz stanja**: knjižica ostaje ista knjižica na svakoj strani (paginacija, isto zaglavlje). |
| Ponoćni dijagram linija | Aerodrom → kancelarija → grad kao linije metroa | **konkurentan** (prepoznavanje putnika da, jasnoća delimično) | **Disciplina uglova**: raster linija bez izuzetka — redovi 32px, sve na 4px mreži. |
| Pulp raketa | Dijagonala brzine | **odbijen** (trkački stil zabranjen) | **Jedan dominantan potez po strani** — pečat, ništa drugo ne viče. |

---

## Pravac A — „Knjižica” (dodeljeni, sa podizanjima)
**Ideja:** Na ovoj strani **servisna knjižica vozila** postaje **sam sajt**: svaka strana je list knjižice,
svaki auto ima svoj zapis, a pregled od 40 tačaka je niz overenih unosa. *Test konkurenta:* drugi
rent-a-car nema potpisanu checklistu od 40 tačaka koju bi upisao — rečenica ne radi za njih.

- **Podizanja:** dve boje mastila (iz risografa) · brojke kao interfejs (iz nixie) · svetli samo aktivno (iz planktona) · jedna knjižica kroz sve strane (iz grada) · stroga mreža (iz dijagrama) · jedan dominantan potez — pečat (iz rakete).
- **Tipografija:** *Archivo* (jedna porodica, širine kao hijerarhija): naslovi **Archivo 500, normalna širina**, 56–88px, tracking −0.03em; unosi i tabele **Archivo 400**, 15–16px, `tabular-nums`; pečati **Archivo Expanded 600 verzal**, 11–13px, tracking +0.08em. `[ref: polestar — jedna porodica, hijerarhija veličinom]` `[skil: anti-generic-design — ne Inter, ≤3 porodice]`
- **Paleta (uloge):** ground `#F3F4F2` hladna svetla hartija (ne krem) · surface `#FFFFFF` list · ink `#1C1E21` grafit · ink-muted `#5D6168` · line `#C7D0D9` plavkasta linija knjižice · accent `#2A44B8` pečat-plava (akcija + overa) · on-accent `#FFFFFF`. Proporcija: ~85% hartija, ~13% grafit, ≤2% plava. `[ref: polestar — gotovo bez boje]` `[skil: impeccable seed — dve boje]`
- **Kompozicija heroa:** levo naslovna strana knjižice — tekstualni wordmark „Takumi” (bez kanjija — kliše) + red „Knjižica · od 2016”; naslov „Auto vas čeka na izlazu. Pregledan.” ; desno **radna forma kao prazan red unosa** (datum preuzimanja · datum vraćanja · lokacija · klasa) sa dugmetom „Overi rezervaciju” u pečat-plavoj. Ispod forme mala vrsta: „Aerodrom Nikola Tesla 24/7 · bez doplate”. Nema velike fotografije u heroju — fotografija je u Flota sekciji. `[mode-persuade — radna akcija u prvom ekranu]` `[brief — anti: slider]`
- **Ritam sekcija:** linirani listovi; svaka sekcija je „strana” sa brojem strane u margini (str. 02, 03…). Pregled: 40 redova u 2 kolone (desktop), svaki red: br. · tačka · kolona „✓” se overava pečatom na scroll — *jedan* veliki pečat „PREGLEDANO 40/40 · potpis” na kraju. Cena: tabela „Uključeno / Nije uključeno” kao rubrike knjižice. Flota: katalog-ćelije sa tankim linijama, svaka ćelija = zapis vozila (model, godište, km, „poslednji pregled: datum”). Dolazak: 4 unosa vremenske linije. `[ref: linear — liste u kolonama, tačke na liniji]` `[ref: teenage — ćelije kataloga]`
- **Oblik:** radius 0 (osim pečata — krug/zaobljeni pravougaonik 4px), linije 1px `line`, bez senki. `[ref: polestar, linear]`
- **Slike:** vozila kao placeholder fotografije u istom uglu (3/4 prednji), na `#E9EBEA` pozadini iste boje kao ćelija; jasno označene „FOTO — [model] — zameniti”. `[ref: polestar — objekat na pozadini iste boje; teenage — isti ugao]`
- **Motion:** pečat se „udara” (scale 1.08→1, rotacija −4°→−2°, 180ms, `cubic-bezier(.2,.9,.3,1.2)`) kad ga red dosegne; ostalo 120–200ms opacity/boja. Reduced motion: pečati već otisnuti. `[skil: emil-design-eng — kratko, ease-out, svrha]` `[ref: linear — 0.1–0.16s]`
- **Jedna živa stvar:** **„Vaš zapis”** — izaberete klasu i datum, a desno se popunjava stranica knjižice sa vašim vozilom, datumom i 40 praznih kućica koje će majstor overiti; vidite tačno šta ćete dobiti potpisano.
- **Namerno ne radi:** nema slidera, nema grida auta sa dugmićima, nema kanjija/japanskih motiva, nema starinskog „vintage” papira i grunge pečata — pečat je čist vektor.
- **Rizici:** može da zvuči birokratski ako copy postane „formular”; rešenje: kratke ljudske rečenice u naslovima. Pečat kao motiv se lako preteruje — samo na overi, nikad dekoracija.

## Pravac B — „Zapisnik” (IMPECCABLE’S PICK — moj prvi kandidat)
**Ideja:** Na ovoj strani **zapisnik o primopredaji** postaje **prikaz automobila**: auto snimljen mirno na
sivoj (kao Polestar), oko njega **40 numerisanih tačaka pregleda** kao na tehničkom crtežu; prelaz preko
tačke otvara šta se proverava. *Test konkurenta:* drugi rent-a-car ima zapisnik o oštećenjima — ali ne 40
tačaka koje pokazuje unapred i potpisuje.

- **Tipografija:** *Albert Sans* samo **400** (+ 500 za dugme), skala 13 / 16 / 22 / 34 / 72px, tracking −0.035em na velikim. Brojevi tačaka u `tabular-nums`. `[ref: polestar — jedna težina, retka skala]`
- **Paleta:** ground `#ECEDEC` (Polestar-siva, ista kao pozadina fotografija) · surface `#F6F6F5` · ink `#111213` · ink-muted 60% ink · line `rgba(17,18,19,.14)` · accent `#111213` (crno dugme, kao Polestar) · success/„u redu” `#1F7A55` samo na overenim tačkama. Gotovo monohromno. `[ref: polestar — bez akcenta, CTA crn]`
- **Kompozicija heroa:** široka fotografija auta (placeholder) na sivoj koja se stapa sa stranom; 40 tankih numerisanih oznaka oko auta (linije-pokazivači); levo dole naslov 72px „40 tačaka. Jedan potpis.” + kratka rečenica; desno dole forma u jednoj traci (datumi · lokacija · klasa · „Rezerviši”). `[ref: polestar — vrednost + linija + oznaka]` `[skil: impeccable new-work — prvi ekran dokazuje mehanizam]`
- **Ritam:** sekcije razdvojene samo prostorom i linijom 1px; pregled kao tabela 4 kolone × 10 (Spolja · Unutra · Tehnika · Dokumenti); flota kao TE katalog — isti ugao, ćelije; specifikacije vozila u 4 kolone kao tehnički list. `[ref: teenage — spec u kolonama]` `[ref: linear — liste]`
- **Oblik:** radius 0, linije 1px, bez senki.
- **Motion:** oznake tačaka se crtaju (stroke-dashoffset 400ms ease-out, stagger 10ms) pri ulasku; hover na tačku 120ms. `[skil: animate]`
- **Jedna živa stvar:** **interaktivni pregled** — dodir/hover na bilo koju od 40 tačaka na autu pokazuje šta se proverava i kako („Dubina šare guma ≥ 4 mm”).
- **Namerno ne radi:** nema boje osim zelene „u redu”; nema kartica; nema japanskih motiva.
- **Rizici (iskreno):** ovo je pravac koji je najbliži „premium auto” estetici (Polestar/Audi) — **poznat**, siguran, efektan, ali manje svoj; zavisi od dobre fotografije auta, a nemamo nijednu (placeholder heroj je najslabiji od tri pravca dok ne stignu prave fotke).

## Pravac C — „Linija dolaska” (konkurentan izazivač: ponoćni dijagram linija, fuzionisan)
**Ideja:** Na ovoj strani **put od aviona do volana** postaje **dijagram linija**: Aerodrom, Kancelarija
Novi Beograd i Adresa u gradu su stanice; predaja vozila je presedanje; 40 tačaka pregleda su stanice na
liniji „Pregled”. *Test konkurenta:* radi delimično (svako može da nacrta mapu) — zato je C rizičniji.

- **Tipografija:** *Overpass* (izveden iz Highway Gothic — saobraćajna signalizacija), 400/600; nazivi stanica fiksne veličine 14px, naslovi 64px. `[seed: transit — humanist transit sans]`
- **Paleta:** ground `#0F1A33` ponoćna emajl-plava · surface `#16244A` · ink `#F4F5F7` porcelan · ink-muted `#A9B3C7` · linije: ćilibar `#E8A33D` (Aerodrom — linija dolaska, akcija), kobalt `#4C7BE0` (Kancelarija), zelena `#3BA272` (Grad). Bez crvene (brief). `[seed: transit]` `[brief — ne crveno dugme]`
- **Kompozicija heroa:** dijagram preko celog prvog ekrana; ćilibarna linija od ikone aviona do „vaš auto” u dolaznom holu; forma je „karta za putovanje” na kraju linije (datumi · stanica preuzimanja · klasa).
- **Oblik:** linije 6px sa zaobljenim krajevima, stanice krugovi; pravi uglovi samo 45°/90°.
- **Motion:** linija se iscrtava pri skrolu (scroll-linked, 1:1, bez easinga); reduced motion: nacrtana.
- **Jedna živa stvar:** izbor stanice preuzimanja menja liniju i pokazuje „vaš auto čeka ovde” + vreme dolaska.
- **Namerno ne radi:** nema fotografija u heroju; nema japanskih motiva.
- **Rizici:** tamna tema na telefonu na suncu; dijagram je ambiciozan za mobilni; najmanje „mirno” od tri.

## Standardni izlaz (kategorija odigrana čisto)
Ako ništa od tri: čist „premium automobilski” sajt po meri Polestar/Lexus — velika fotografija, mirna
tipografija, forma ispod. Bez ironije, na punom nivou izrade. Nije preporuka.

## Provera
- Zabranjeni obrasci: nijedan pravac nema centrirani hero sa 2 dugmeta, grid ikonica-kartica, ljubičasti
  gradijent, Inter, emoji, bež po defaultu. ✓
- Max ~1/3 odluka iz jedne reference: A — Polestar (paleta, objekat), Linear (mreža, liste), TE (katalog),
  seed (knjižica, podizanja) ✓ · B — oslanja se na Polestar više od ostalih (≈40%) — navedeno kao rizik ·
  C — pretežno seed, reference samo kroz razmake ✓

## Preporuka
**A — „Knjižica”.** Jedino A pretvara glavni dokaz (potpisana checklista od 40 tačaka) u strukturu celog
sajta, a ne u jednu sekciju; radi bez ijedne fotografije (važno — nemamo ih), svetao je i čitljiv na
telefonu, i nije ni na šta u kategoriji nalik. B je sigurniji i lepši *kad* stignu fotografije; C je
najsmeliji ali se kosi sa „miran”.

## Ispravka posle Lukinog komentara (17.10.)
Sajt je **čisto prezentacioni** sajt rent-a-car firme iz Beograda. Pravci A i C pretvaraju ceo sajt u
metaforu (knjižica, mapa metroa) — to sakriva jednostavnu ponudu. Luka je rekao da izaberem sam.

## Izabran pravac: B, prilagođen — „Izložba”
Prezentacioni sajt u Polestar/TE registru: mirna fotografija vozila na sivoj, jedna težina pisma,
katalog flote kao TE, detalji kao Linear liste. **40 tačaka je akcenat** (jedna sekcija na početnoj +
cela checklista na „Kako funkcioniše”), ne struktura sajta. Iz B se zadržava: paleta, tipografija,
oblik, motion. Menja se: heroj nije dijagram sa 40 oznaka nego mirna fotografija + vrednosti
(„25 vozila · < 3 godine · 40 tačaka · 0–24 aerodrom”); forma nije u heroju nego pri dnu strane
(upit → WhatsApp). Od A se zadržava jedna disciplina: **brojke kao interfejs** (stalno mesto za 40 / 0 € / 0–24 / < 3).

## Revizija 2 (17.10.) — Luka: „previše generički, ni blizu produkcije”; referenca horizone-visuvate.framer.website
Novi glavni uzor je **Horizone** (Framer šablon za rent-a-car), uhvaćen u `references/horizone/`. Uzimamo
strukturu i sistem: hero sa fotografijom u zaobljenom okviru i navigacijom preko nje, forma koja preklapa
dno heroja, katalog izrezanih vozila na svetloj podlozi sa cenom i strelicom, pločice klasa, koraci sa
linijama, lista „sitna slova” + kartica sa brojkama, foto-banner, FAQ harmonika, tamni footer u okviru.
**Ne uzimamo:** njihove fotografije, tekst, logo, Inter (zabrana → Onest), popuste/kodove, „trusted by”
logoe i recenzije (bili bi izmišljeni). Takumi-specifično: Beograd i aerodrom na fotografijama, pregled
od 40 tačaka kao interaktivna sekcija (tačke na autu), Lexus bez depozita, porodično od 2016.
Fotografije: privremene, Wikimedia Commons (slobodne licence), zasluge u `public/images/credits.json`.
