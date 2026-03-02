# Dokumentacija slika (kolmix-v2)

- **kolmix-ba-images.json** – rezultat scrapanja trenutne kolmix.ba stranice (svi `img` src, background-url, link href na slike). Referenca što stara stranica koristi.
- **image-catalog.json** – katalog za redesign: mapiranje sekcija na datoteke, dimenzije, responzivne širine (responsiveWidths). Koristi ga skripta i komponente.

Responzivne varijante (-400w.webp, -640w.webp, -800w itd.) generiraš s:

```bash
npm run images:responsive
```

Slike se nalaze u `public/images/`. Komponenta `ResponsiveImage` koristi te varijante preko `<picture>` i `srcSet`.
