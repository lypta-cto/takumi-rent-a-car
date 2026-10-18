# Takumi Rent a Car — sajt

Prezentacioni sajt (Nuxt 4 + Tailwind 4), srpski + engleski. Napravljen u `websites-doc` builderu.

```bash
cd app && npm ci && npm run dev      # http://localhost:3000
npm run check:tokens && npm run build
```

- `brief.md`, `PRODUCT.md` — šta je sajt i za koga; `DESIGN.md` — dizajn sistem; `design-direction.md` — kako je izabran pravac
- Copy: `app/app/content/sr.ts`, `en.ts`; flota, cene, kontakt: `app/app/data/fleet.ts`
- Sve što klijent treba da potvrdi je u copy-ju označeno `[[…]]` (na sajtu: isprekidano + „potvrditi”)
- Fotografije i video su **privremeni** (Wikimedia Commons, Coverr) — zasluge u `app/public/images/credits.json`, strana `/fotografije`
