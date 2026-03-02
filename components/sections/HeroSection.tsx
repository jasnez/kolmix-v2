import Image from "next/image";

const HERO_DESKTOP = "/images/hero/slide-1-supe.webp";
const HERO_MOBILE = "/images/hero/slide-1-supe-mobile.webp";

export function HeroSection() {
  return (
    <section className="relative min-h-[420px] md:min-h-[520px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-kolmix-primary">
        <Image
          src={HERO_DESKTOP}
          alt="KolMix supe – poboljšane recepture"
          fill
          className="object-cover opacity-90 hidden md:block"
          sizes="100vw"
          priority
        />
        <Image
          src={HERO_MOBILE}
          alt="KolMix supe – poboljšane recepture"
          fill
          className="object-cover opacity-90 md:hidden"
          sizes="100vw"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-kolmix-dark/60 via-transparent to-kolmix-dark/40" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-kolmix-light">
        <p className="text-kolmix-secondary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
          Začinite svoj život
        </p>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 drop-shadow-lg">
          KolMix – 27 godina tradicije
        </h1>
        <p className="text-lg md:text-xl text-kolmix-light/90 mb-8 max-w-2xl mx-auto">
          Začini, supe i dresingi koji Vašoj hrani daju jedinstvenu aromu i okus.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="/proizvodi"
            className="px-8 py-3 rounded-lg bg-kolmix-primary text-white font-semibold hover:bg-kolmix-primary/90 transition-colors border-2 border-kolmix-primary"
          >
            Naši proizvodi
          </a>
          <a
            href="/recepti"
            className="px-8 py-3 rounded-lg border-2 border-kolmix-light text-kolmix-light font-semibold hover:bg-white/10 transition-colors"
          >
            Recepti
          </a>
        </div>
      </div>
    </section>
  );
}
