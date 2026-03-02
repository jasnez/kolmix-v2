import Link from "next/link";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const CATEGORIES = [
  {
    slug: "zacini",
    name: "Začini",
    href: "/proizvodi/zacini",
    imageBase: "/images/categories/zacini",
    widths: [400, 640, 800],
    alt: "KolMix začini",
  },
  {
    slug: "supe",
    name: "Supe",
    href: "/proizvodi/supe",
    imageBase: "/images/categories/supe",
    widths: [400, 640, 800],
    alt: "KolMix supe",
  },
  {
    slug: "pomoc-kuhanje",
    name: "Pomoć pri kuhanju",
    href: "/proizvodi/zacini-u-staklu",
    imageBase: "/images/categories/pomoc-kuhanje",
    widths: [400, 640, 800],
    alt: "Pomoć pri kuhanju – začini u staklu",
  },
];

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-kolmix-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
          Iz naše ponude
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark mb-4">
          Kategorije proizvoda
        </h2>
        <p className="text-kolmix-text/80 max-w-2xl mb-12">
          Odaberi kategoriju i pronađi proizvode koji će začiniti tvoj obrok.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="group block rounded-2xl overflow-hidden bg-kolmix-neutral border border-kolmix-neutral shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <ResponsiveImage
                  basePath={cat.imageBase}
                  widths={cat.widths}
                  fallbackExt="jpg"
                  alt={cat.alt}
                  fill
                  className="group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-xl text-kolmix-dark group-hover:text-kolmix-primary transition-colors">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
