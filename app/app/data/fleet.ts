// Primer flote — tačni modeli, godišta i cene [[potvrditi sa klijentom]].
export type CarClass = 'kompakt' | 'limuzina' | 'suv' | 'premium'
export type Shape = 'hatch' | 'sedan' | 'suv'

export interface Car {
  slug: string
  brand: 'Toyota' | 'Mazda' | 'Honda' | 'Lexus'
  model: string
  class: CarClass
  shape: Shape
  year: number
  transmission: { sr: string, en: string }
  fuel: { sr: string, en: string }
  seats: number
  bags: number
  priceFrom?: number // € / dan, 8+ dana — [[potvrditi]]
}

export const carImage = (slug: string) => `/images/cars/${slug}.webp`

const auto = { sr: 'automatski', en: 'automatic' }
const manual = { sr: 'manuelni', en: 'manual' }
const hybrid = { sr: 'hibrid', en: 'hybrid' }
const petrol = { sr: 'benzin', en: 'petrol' }
const plugin = { sr: 'plug-in hibrid', en: 'plug-in hybrid' }

export const classes: { id: CarClass, sr: string, en: string, prices: [number, number, number], cover: string }[] = [
  { id: 'kompakt', sr: 'Kompakt', en: 'Compact', prices: [38, 34, 30], cover: 'toyota-yaris-hybrid' },
  { id: 'limuzina', sr: 'Limuzina', en: 'Sedan', prices: [48, 44, 40], cover: 'toyota-corolla-sedan' },
  { id: 'suv', sr: 'SUV', en: 'SUV', prices: [62, 56, 52], cover: 'toyota-rav4' },
  { id: 'premium', sr: 'Premium · Lexus', en: 'Premium · Lexus', prices: [95, 88, 80], cover: 'lexus-nx-350h' },
]

export const fleet: Car[] = [
  { slug: 'toyota-yaris-hybrid', brand: 'Toyota', model: 'Yaris Hybrid', class: 'kompakt', shape: 'hatch', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 2, priceFrom: 30 },
  { slug: 'mazda-2', brand: 'Mazda', model: '2', class: 'kompakt', shape: 'hatch', year: 2024, transmission: manual, fuel: petrol, seats: 5, bags: 2, priceFrom: 30 },
  { slug: 'toyota-corolla-sedan', brand: 'Toyota', model: 'Corolla Sedan Hybrid', class: 'limuzina', shape: 'sedan', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 3, priceFrom: 40 },
  { slug: 'mazda-3-sedan', brand: 'Mazda', model: '3 Sedan', class: 'limuzina', shape: 'sedan', year: 2023, transmission: auto, fuel: petrol, seats: 5, bags: 3, priceFrom: 40 },
  { slug: 'honda-civic', brand: 'Honda', model: 'Civic e:HEV', class: 'limuzina', shape: 'hatch', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 3, priceFrom: 42 },
  { slug: 'toyota-rav4', brand: 'Toyota', model: 'RAV4 Hybrid', class: 'suv', shape: 'suv', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 4, priceFrom: 52 },
  { slug: 'mazda-cx-5', brand: 'Mazda', model: 'CX-5', class: 'suv', shape: 'suv', year: 2023, transmission: auto, fuel: petrol, seats: 5, bags: 4, priceFrom: 52 },
  { slug: 'honda-cr-v', brand: 'Honda', model: 'CR-V e:HEV', class: 'suv', shape: 'suv', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 4, priceFrom: 55 },
  { slug: 'lexus-es-300h', brand: 'Lexus', model: 'ES 300h', class: 'premium', shape: 'sedan', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 3, priceFrom: 80 },
  { slug: 'lexus-nx-350h', brand: 'Lexus', model: 'NX 350h', class: 'premium', shape: 'suv', year: 2024, transmission: auto, fuel: hybrid, seats: 5, bags: 4, priceFrom: 85 },
  { slug: 'lexus-rx-450h', brand: 'Lexus', model: 'RX 450h+', class: 'premium', shape: 'suv', year: 2025, transmission: auto, fuel: plugin, seats: 5, bags: 4, priceFrom: 95 },
]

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

// Per-car equipment highlights for the detail page — model-level, trim depends on the car [[potvrditi]].
type T = { sr: string, en: string }
const carplay: T = { sr: 'Apple CarPlay / Android Auto', en: 'Apple CarPlay / Android Auto' }
const acc: T = { sr: 'Adaptivni tempomat', en: 'Adaptive cruise control' }
const cam: T = { sr: 'Kamera za vožnju unazad', en: 'Reversing camera' }
const awd: T = { sr: 'Pogon na sva četiri točka', en: 'All-wheel drive' }
const leather: T = { sr: 'Kožna sedišta', en: 'Leather seats' }
const hud: T = { sr: 'Head-up displej', en: 'Head-up display' }
const city: T = { sr: 'Lak za parkiranje u centru', en: 'Easy to park in the centre' }
const boot = (l: number): T => ({ sr: `Prtljažnik oko ${l} l`, en: `Boot around ${l} l` })
const use = (l: string): T => ({ sr: `Potrošnja oko ${l} l/100 km`, en: `Around ${l.replace(',', '.')} l/100 km` })

export const highlights: Record<string, T[]> = {
  'toyota-yaris-hybrid': [use('4'), city, carplay],
  'mazda-2': [{ sr: 'Manuelni menjač, 6 brzina', en: 'Six-speed manual' }, city, carplay],
  'toyota-corolla-sedan': [boot(470), use('4,5'), acc],
  'mazda-3-sedan': [boot(450), hud, acc],
  'honda-civic': [use('5'), acc, carplay],
  'toyota-rav4': [awd, boot(580), cam],
  'mazda-cx-5': [boot(520), hud, cam],
  'honda-cr-v': [boot(590), acc, cam],
  'lexus-es-300h': [leather, acc, boot(450)],
  'lexus-nx-350h': [awd, leather, cam],
  'lexus-rx-450h': [{ sr: 'Oko 65 km samo na struju', en: 'Around 65 km on electric power alone' }, awd, leather],
}
