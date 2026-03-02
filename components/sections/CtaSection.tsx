import Link from "next/link";

export function CtaSection() {
  return (
    <section className="py-16 md:py-20 bg-kolmix-secondary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-light mb-4">
          Želite surađivati?
        </h2>
        <p className="text-kolmix-light/90 text-lg mb-8">
          Kontaktirajte nas za ponude, distribuciju ili saradnju. Radujemo se vašem upitu.
        </p>
        <Link
          href="/kontakt"
          className="inline-flex px-8 py-4 rounded-lg bg-kolmix-dark text-kolmix-light font-semibold hover:bg-kolmix-dark/90 transition-colors"
        >
          Kontakt
        </Link>
      </div>
    </section>
  );
}
