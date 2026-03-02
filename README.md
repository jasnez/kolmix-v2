# KolMix.ba Redesign – Draft 2

Drugi draft redesigna kolmix.ba: **Spice Warmth** paleta, Next.js 15, Strapi 5 (CMS).

## Pokretanje

```bash
npm install
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000).

## Što je urađeno

- Next.js 15 (App Router), TypeScript, **Tailwind CSS v4** (CSS-first, `@theme` u globals.css)
- Paleta **Spice Warmth**, fontovi DM Sans + DM Serif Display (next/font)
- Layout: Header (logo, sticky, transparent → solid), Footer
- **Homepage sekcije:** Hero (desktop+mobile slike), Naši brendovi, Istaknuto, Kategorije, KolMix u brojevima, O nama, Certifikati, Recepti, CTA, Novosti
- **Slike** kopirane iz `Kolmix\web\public\images\` u `public/images/`
- **Strapi 5:** tipovi i API u `lib/strapi/`; Recepti i Novosti na homepageu (placeholder ako nema API)

## Sljedeći koraci

Vidi **[NEXT-STEPS.md](./NEXT-STEPS.md)** za animacije, i18n, SEO.

## Slike

Slike su **već kopirane** iz `Kolmix\web\public\images\` u `kolmix-v2/public/images/`. U `docs` su samo markdown i JSON – nema image datoteka u docs.
