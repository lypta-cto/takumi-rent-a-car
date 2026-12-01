// Flota iz ponude klijenta (decembar 2026): modeli, godišta, menjači, sedišta i boje su od klijenta.
// Cenovnik (1–5 / 6–15 / 16–30 / 31+ dana) i depozit od klijenta, 1.12.2026 — za Passat, Prius, Rio i Aygo X.
// Ostala vozila: cena na upit dok klijent ne pošalje. Pogon (gorivo) osim Priusa je [[potvrditi]].
export type CarClass = 'ekonomicna' | 'srednja' | 'krosover' | 'karavan'
export type Shape = 'hatch' | 'sedan' | 'suv' | 'wagon'

export interface Car {
  slug: string
  brand: string
  model: string
  class: CarClass
  shape: Shape
  year: number
  transmission: { sr: string, en: string }
  fuel: { sr: string, en: string }
  color: { sr: string, en: string }
  seats: number
  bags: number
  rates?: Rates // € / dan po trajanju (tiers)
  priceFrom?: number // najniža dnevna cena (31+ dana) — izvedeno iz rates
}

export type Rates = [number, number, number, number]
/** Rental-length tiers, inclusive day ranges. */
export const tiers: { min: number, max: number }[] = [
  { min: 1, max: 5 }, { min: 6, max: 15 }, { min: 16, max: 30 }, { min: 31, max: Infinity },
]
export const tierIndex = (days: number) => Math.max(0, tiers.findIndex(t => days >= t.min && days <= t.max))
/** Deposit in € (client: "200€ +" — from 200 €, can be higher depending on the car). */
export const deposit = 200

export const carImage = (slug: string) => `/images/cars/${slug}.webp`

const auto = { sr: 'automatski', en: 'automatic' }
const manual = { sr: 'manuelni', en: 'manual' }
const hybrid = { sr: 'hibrid', en: 'hybrid' }
const petrol = { sr: 'benzin', en: 'petrol' }
const diesel = { sr: 'dizel', en: 'diesel' }
const white = { sr: 'bela', en: 'white' }
const red = { sr: 'crvena', en: 'red' }
const grey = { sr: 'siva', en: 'grey' }

export const classes: { id: CarClass, sr: string, en: string, cover: string }[] = [
  { id: 'ekonomicna', sr: 'Ekonomična', en: 'Economy', cover: 'kia-rio' },
  { id: 'srednja', sr: 'Srednja klasa', en: 'Mid-size', cover: 'toyota-corolla' },
  { id: 'krosover', sr: 'Krosover', en: 'Crossover', cover: 'citroen-c3-aircross' },
  { id: 'karavan', sr: 'Karavan', en: 'Estate', cover: 'vw-passat-variant' },
]

const rows: Car[] = [
  { slug: 'toyota-aygo-x', brand: 'Toyota', model: 'Aygo X', class: 'ekonomicna', shape: 'hatch', year: 2022, transmission: manual, fuel: petrol, color: white, seats: 4, bags: 1, rates: [35, 30, 25, 20] },
  { slug: 'kia-rio', brand: 'Kia', model: 'Rio', class: 'ekonomicna', shape: 'hatch', year: 2022, transmission: manual, fuel: petrol, color: red, seats: 5, bags: 2, rates: [40, 35, 30, 27] },
  { slug: 'peugeot-207', brand: 'Peugeot', model: '207', class: 'ekonomicna', shape: 'hatch', year: 2009, transmission: manual, fuel: petrol, color: grey, seats: 5, bags: 2 },
  { slug: 'toyota-corolla', brand: 'Toyota', model: 'Corolla', class: 'srednja', shape: 'sedan', year: 2025, transmission: manual, fuel: petrol, color: white, seats: 5, bags: 3 },
  { slug: 'toyota-prius', brand: 'Toyota', model: 'Prius', class: 'srednja', shape: 'hatch', year: 2021, transmission: auto, fuel: hybrid, color: white, seats: 5, bags: 3, rates: [55, 45, 38, 30] },
  { slug: 'citroen-c3-aircross', brand: 'Citroën', model: 'C3 Aircross', class: 'krosover', shape: 'suv', year: 2025, transmission: auto, fuel: petrol, color: white, seats: 5, bags: 3 },
  { slug: 'vw-passat-variant', brand: 'Volkswagen', model: 'Passat Variant', class: 'karavan', shape: 'wagon', year: 2019, transmission: auto, fuel: diesel, color: white, seats: 5, bags: 5, rates: [60, 48, 40, 33] },
  { slug: 'bmw-3-touring', brand: 'BMW', model: 'Serija 3 Touring', class: 'karavan', shape: 'wagon', year: 2014, transmission: auto, fuel: diesel, color: white, seats: 5, bags: 4 },
]
export const fleet: Car[] = rows.map(r => ({ ...r, priceFrom: r.rates ? Math.min(...r.rates) : undefined }))

export const checklist: { group: { sr: string, en: string }, items: { sr: string, en: string }[] }[] = [
  { group: { sr: 'Spolja', en: 'Exterior' }, items: [
    { sr: 'Karoserija — foto-zapis sa svih strana', en: 'Bodywork — photo record from every side' },
    { sr: 'Vetrobran i stakla bez pukotina', en: 'Windscreen and windows free of cracks' },
    { sr: 'Farovi, štop i pokazivači', en: 'Headlights, brake lights and indicators' },
    { sr: 'Brisači i tečnost za stakla', en: 'Wipers and washer fluid' },
    { sr: 'Dubina šare guma min. 4 mm', en: 'Tyre tread depth min. 4 mm' },
    { sr: 'Pritisak u gumama', en: 'Tyre pressure' },
    { sr: 'Felne bez oštećenja', en: 'Wheels free of damage' },
    { sr: 'Rezervni točak ili set za krpljenje', en: 'Spare wheel or repair kit' },
    { sr: 'Tablice i nalepnice', en: 'Plates and stickers' },
    { sr: 'Spoljašnje pranje', en: 'Exterior wash' },
  ] },
  { group: { sr: 'Unutra', en: 'Interior' }, items: [
    { sr: 'Dubinsko čišćenje i dezinfekcija', en: 'Deep clean and disinfection' },
    { sr: 'Sedišta i sigurnosni pojasevi', en: 'Seats and seat belts' },
    { sr: 'Klima i grejanje', en: 'Air conditioning and heating' },
    { sr: 'Multimedija, Bluetooth, CarPlay / Android Auto', en: 'Infotainment, Bluetooth, CarPlay / Android Auto' },
    { sr: 'USB punjači', en: 'USB chargers' },
    { sr: 'Retrovizori i podešavanja', en: 'Mirrors and adjustments' },
    { sr: 'Prtljažnik prazan i čist', en: 'Boot empty and clean' },
    { sr: 'Nepušačko vozilo — bez mirisa', en: 'Non-smoking car — no odour' },
    { sr: 'Prsluk, trougao, prva pomoć', en: 'Vest, triangle, first-aid kit' },
    { sr: 'Aparat za gašenje požara', en: 'Fire extinguisher' },
  ] },
  { group: { sr: 'Tehnika', en: 'Mechanical' }, items: [
    { sr: 'Nivo ulja', en: 'Oil level' },
    { sr: 'Rashladna tečnost', en: 'Coolant' },
    { sr: 'Kočiona tečnost', en: 'Brake fluid' },
    { sr: 'Kočnice — test', en: 'Brakes — test' },
    { sr: 'Akumulator / hibridni sistem', en: 'Battery / hybrid system' },
    { sr: 'Bez upozorenja na instrument tabli', en: 'No warning lights on the dashboard' },
    { sr: 'Servisni interval u roku', en: 'Service interval up to date' },
    { sr: 'Kamera i senzori za parkiranje', en: 'Camera and parking sensors' },
    { sr: 'Probna vožnja', en: 'Test drive' },
    { sr: 'Pun rezervoar / baterija', en: 'Full tank / battery' },
  ] },
  { group: { sr: 'Dokumenti', en: 'Documents' }, items: [
    { sr: 'Saobraćajna dozvola', en: 'Registration certificate' },
    { sr: 'Polisa osiguranja', en: 'Insurance policy' },
    { sr: 'Zeleni karton', en: 'Green card' },
    { sr: 'Ugovor o najmu', en: 'Rental agreement' },
    { sr: 'Zapisnik stanja sa fotografijama', en: 'Condition report with photos' },
    { sr: 'Kilometraža upisana', en: 'Mileage recorded' },
    { sr: 'Nivo goriva upisan', en: 'Fuel level recorded' },
    { sr: 'Broj za pomoć 0–24 u vozilu', en: '24/7 assistance number in the car' },
    { sr: 'Uputstvo za vozilo', en: 'Vehicle manual' },
    { sr: 'Potpis tehničara i klijenta', en: 'Technician’s and customer’s signature' },
  ] },
]

export const contact = {
  phone: '+381 6X XXX XXXX', // [[potvrditi]]
  whatsapp: '3816XXXXXXXX', // [[potvrditi]] — broj za wa.me, bez + i razmaka
  email: 'info@takumi.rs', // [[potvrditi]]
  address: 'Bulevar …, Novi Beograd', // [[potvrditi]]
  hours: { sr: 'pon–sub 8–20', en: 'Mon–Sat 8am–8pm' }, // [[potvrditi]]
  mapUrl: 'https://maps.google.com/?q=Novi+Beograd', // [[potvrditi]]
}

// Per-car highlights for the detail page — model-level figures, trim depends on the car [[potvrditi]].
type T = { sr: string, en: string }
const carplay: T = { sr: 'Apple CarPlay / Android Auto', en: 'Apple CarPlay / Android Auto' }
const ac: T = { sr: 'Klima uređaj', en: 'Air conditioning' }
const city: T = { sr: 'Lak za parkiranje u centru', en: 'Easy to park in the centre' }
const cam: T = { sr: 'Kamera za vožnju unazad', en: 'Reversing camera' }
const boot = (l: number): T => ({ sr: `Prtljažnik oko ${l} l`, en: `Boot around ${l} l` })
const use = (l: string): T => ({ sr: `Potrošnja oko ${l} l/100 km`, en: `Around ${l.replace(',', '.')} l/100 km` })

export const highlights: Record<string, T[]> = {
  'toyota-aygo-x': [city, boot(230), ac],
  'kia-rio': [city, boot(325), ac],
  'peugeot-207': [city, boot(310), ac],
  'toyota-corolla': [boot(470), carplay, cam],
  'toyota-prius': [use('4,5'), boot(500), carplay],
  'citroen-c3-aircross': [boot(460), carplay, cam],
  'vw-passat-variant': [boot(650), carplay, cam],
  'bmw-3-touring': [boot(495), ac, { sr: 'Zadnji pogon, 8 brzina', en: 'Rear-wheel drive, 8-speed' }],
}
