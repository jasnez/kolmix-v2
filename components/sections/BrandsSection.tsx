import Link from "next/link";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const BRANDS = [
  {
    slug: "kolmix",
    name: "KolMix",
    description: "Začini, supe, dresing",
    href: "/proizvodi",
    imageBase: "/images/brands/kolmix",
    widths: [400, 640, 800],
    alt: "KolMix – začini, supe, dresing",
  },
  {
    slug: "mixes",
    name: "Mixes",
    description: "Mješavine začina",
    href: "/proizvodi/mjesavine",
    imageBase: "/images/brands/mixes",
    widths: [400, 640, 800],
    alt: "Mixes – mješavine začina",
  },
  {
    slug: "pomoc",
    name: "Pomoć pri kuhanju",
    description: "Začini u staklu",
    href: "/proizvodi/zacini-u-staklu",
    imageBase: "/images/brands/pomoc",
    widths: [400, 640, 800],
    alt: "Pomoć pri kuhanju – začini u staklu",
  },
  {
    slug: "premium",
    name: "Premium Gastro",
    description: "Profesionalno pakovanje",
    href: "/proizvodi/gastro",
    imageBase: "/images/brands/premium",
    widths: [400, 640, 800],
    alt: "Premium Gastro – profesionalno pakovanje",
  },
];

function BrandCard({
  name,
  description,
  href,
  imageBase,
  widths,
  alt,
}: (typeof BRANDS)[0]) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl overflow-hidden bg-kolmix-neutral border border-kolmix-neutral shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
    >
      <div className="aspect-[4/5] relative bg-kolmix-neutral overflow-hidden">
        <ResponsiveImage
          basePath={imageBase}
          widths={widths}
          fallbackExt="jpg"
          alt={alt}
          fill
          className="group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-kolmix-dark group-hover:text-kolmix-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-kolmix-text/80">{description}</p>
      </div>
    </Link>
  );
}

export function BrandsSection() {
  return (
    <section className="py-16 md:py-24 bg-kolmix-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
          Naši brendovi
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark mb-4">
          Začinite svoj život
        </h2>
        <p className="text-kolmix-text/80 max-w-2xl mb-12">
          Začinite meso, ribu, juhu ili povrće jedinstvenim KolMix začinima koji
          Vašoj hrani daju jedinstvenu aromu i okus.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRANDS.map((b) => (
            <BrandCard key={b.slug} {...b} />
          ))}
        </div>
      </div>
    </section>
  );
}
