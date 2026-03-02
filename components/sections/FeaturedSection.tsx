import Link from "next/link";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function FeaturedSection() {
  return (
    <section className="py-16 md:py-24 bg-kolmix-neutral">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[400px]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <ResponsiveImage
              basePath="/images/features/supe-grupna"
              widths={[400, 640, 800]}
              fallbackExt="png"
              alt="KolMix supe – asortiman"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
              Istaknuto
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark mb-4">
              Naše supe – poboljšane recepture
            </h2>
            <p className="text-kolmix-text/90 leading-relaxed mb-6">
              KolMix supe donose autentičan okus i jednostavnu pripremu na vaš stol.
              Bogate recepture, kvalitetne sirovine i tradicija od 1998. godine.
            </p>
            <Link
              href="/proizvodi/supe"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-kolmix-primary text-white font-semibold hover:bg-kolmix-primary/90 transition-colors"
            >
              Pogledaj supe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
