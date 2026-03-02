# KolMix Redesign – Draft 2: Sljedeći koraci

Ovaj dokument opisuje redoslijed rada za drugi draft kolmix.ba prema analizi konkurencije, paleti **Spice Warmth** i wireframeu.

---

## 1. Što imamo

- **Paleta:** Spice Warmth (preporučena) – paprika red, turmeric gold, herb green, cinnamon brown, dark roast, cream spice, warm sand, espresso
- **Framework:** Next.js (App Router, TypeScript)
- **CMS:** Strapi 5 (već imate pristup)
- **Slike:** Katalog i putanje u `C:\Users\Jasne\Kolmix\web\docs` (IMAGE-CATALOG.md, image-catalog.json); slike mogu biti u `Kolmix\web\public\images\` ili se referencirati prema katalogu
- **Wireframe:** 12 sekcija (Navigacija, Hero, Naši brendovi, Istaknuto, Kategorije, KolMix u brojevima, O nama, Certifikati, Recepti, CTA, Novosti, Footer)

---

## 2. Sljedeći koraci (prioritet)

### Faza A: Temelj (sada)

| # | Korak | Opis |
|---|--------|------|
| 1 | **Next.js projekt** | Inicijalizirati Next.js 14+ (App Router), TypeScript, Tailwind. Uvesti Spice Warmth kao CSS varijable / Tailwind theme. |
| 2 | **Design tokens** | Datoteka s bojama i tipografijom (DM Serif Display + DM Sans prema prijedlogu). |
| 3 | **Struktura mapa** | `app/`, `components/` (layout, sections, ui), `lib/`, `public/images/` prema image-catalog.json (hero, brands, features, categories, ponuda3, certs). |
| 4 | **Layout + Navigacija** | Osnovni layout s sticky nav (logo, linkovi, jezik, CTA), transparent na hero, solid on scroll. |

### Faza B: Homepage sekcije (po wireframeu)

| # | Sekcija | Izvor sadržaja | Napomene |
|---|---------|-----------------|----------|
| 5 | **Hero** | Slike iz docs kataloga (`hero/slide-1-supe.webp` itd.) | Full-width, overlay, naslov + CTA, optional particles. Mobile: vertikalna varijanta. |
| 6 | **Naši brendovi** | Strapi ili statično | 4 kartice (KolMix, Mixes, Pomoć, Premium), slike iz `images/brands/`. |
| 7 | **Istaknuto (npr. Nove supe)** | Strapi | Split layout, slika + tekst + CTA, parallax. |
| 8 | **Kategorije proizvoda** | Strapi / statično | Bento/masonry grid, slike iz features/categories. |
| 9 | **KolMix u brojevima** | Statično | Crvena sekcija, counter animacija: 150+ proizvoda, 27 godina, 23 tržišta, 1. IFS u BiH. |
| 10 | **O nama / Priča** | Strapi | Timeline 1998–danas, alternating layout. |
| 11 | **Certifikati** | Statično + slike | IFS, HACCP, HALAL, SA 8000 – tamna sekcija. |
| 12 | **Recepti (NOVO)** | Strapi 5 | Carousel recepata koji koriste KolMix proizvode – nova sekcija kao kod Vegete. |
| 13 | **Poziv na suradnju (CTA)** | Statično | Warm CTA, kontakt forma ili link. |
| 14 | **Novosti** | Strapi 5 | 3 najnovije u karticama (datum, thumbnail, naslov, excerpt). |
| 15 | **Footer** | Statično | Kontakt, linkovi, društvene mreže, newsletter, copyright. |

### Faza C: Strapi 5 i sadržaj

| # | Korak | Opis |
|---|--------|------|
| 16 | **Strapi 5 shema** | Kolekcije: Recepti (naslov, slug, slika, sastojci, koraci, povezani proizvodi), Novosti (naslov, slug, datum, thumbnail, excerpt, body), eventualno Proizvodi/Kategorije ako već nisu. |
| 17 | **API + fetch** | Next.js fetch prema Strapi REST ili GraphQL; cache (revalidate) za homepage. |
| 18 | **Slike u Next.js** | `next/image` sa `sizes` i putanjama iz image-catalog; placeholder dok se slike ne stave u `public/images/`. |

### Faza D: Dizajn i kvaliteta

| # | Korak | Opis |
|---|--------|------|
| 19 | **Animacije** | Framer Motion: scroll-triggered ulazi, hover na karticama, counter animacija u „KolMix u brojevima”. |
| 20 | **Responzivnost** | Breakpointi prema HOMEPAGE-SEKCIJE.md i wireframeu; mobile-first. |
| 21 | **i18n** | Bosanski + engleski (npr. next-intl ili next-i18next). |
| 22 | **SEO + OG** | Meta, og.png 1200×630, sitemap. |

---

## 3. Preporuka za framework

- **Next.js** je dobar izbor: App Router, `next/image`, API rute ako trebate proxy prema Strapi, dobra podrška za i18n i SEO. Alternativa bi bila **Astro** ako želite više statičnog sadržaja i manje JS-a; za interaktivne sekcije (carousel, counter, form) Next.js je pogodan.

---

## 4. Slike – kako koristiti docs

- **Referenca:** `C:\Users\Jasne\Kolmix\web\docs\IMAGE-CATALOG.md` i `image-catalog.json`.
- **Lokacija u projektu:** Kopirati ili symlink `Kolmix\web\public\images\*` u `kolmix-v2\public\images\` ako su slike tamo pripremljene; inače koristiti putanje iz kataloga i dodati placeholder dok se slike ne dodaju.
- **Responzivnost:** WebP, srcset (npr. 640, 828, 1200, 1920 za hero), `sizes` u `next/image`.

---

## 5. Kratki checklist za prvi sprint

- [x] Next.js projekt s TypeScript i Tailwind
- [x] Spice Warmth paleta u kodu (CSS @theme)
- [x] Layout + navigacija (sticky, transparent → solid, logo)
- [x] Hero sekcija (desktop + mobilna slika)
- [x] Sekcija „Naši brendovi” (4 kartice sa slikama)
- [x] Sekcija „KolMix u brojevima”
- [x] Footer osnova
- [x] Sekcije: Istaknuto, Kategorije, O nama, Certifikati, Recepti, CTA, Novosti
- [x] Slike kopirane iz Kolmix/web/public/images u kolmix-v2
- [x] Strapi tipovi i fetch (Recepti, Novosti) – poveži `NEXT_PUBLIC_STRAPI_URL` kad je Strapi spreman

Nakon toga: animacije (Framer Motion), i18n (bs/en), SEO (og.png, sitemap).
