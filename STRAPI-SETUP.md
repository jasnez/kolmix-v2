# Povezivanje Strapi 5 s kolmix-v2

Sve potrebno je već urađeno. **Ne trebaš ništa ručno podešavati u Strapi adminu.**

## Što je urađeno

- **Strapi (Kolmix/cms):** Kolekcija **Recipe** (recepti) i **bootstrap** koji automatski daje Public dozvole za `article` i `recipe` (find, findOne).
- **kolmix-v2:** `.env.local` s `NEXT_PUBLIC_STRAPI_URL`, `next.config.ts` s `images.remotePatterns` za slike s Strapija, i API koji koristi `cover` za članke i `image` za recepte.

## Što ti treba

1. **Pokreni Strapi** (prvi put nakon dodane Recipe kolekcije):
   ```bash
   cd C:\Users\Jasne\Kolmix\cms
   npm run develop
   ```
   Pri prvom pokretanju bootstrap će postaviti dozvole. Admin: http://localhost:1337/admin

2. **Pokreni Next.js:**
   ```bash
   cd C:\Users\Jasne\kolmix-v2
   npm run dev
   ```
   Ako Strapi radi na drugom portu ili URL-u, u `.env.local` stavi taj URL (npr. `NEXT_PUBLIC_STRAPI_URL=http://localhost:1337`).

3. U Strapi adminu **dodaj recepte i objavi članke** (s naslovnom slikom ako želiš). Homepage će ih automatski dohvatiti.

Za produkciju: u `.env.local` (ili na serveru) postavi `NEXT_PUBLIC_STRAPI_URL` na pravi Strapi URL i u `next.config.ts` dodaj taj hostname u `images.remotePatterns` ako je drugačiji od `cms.kolmix.ba`.
