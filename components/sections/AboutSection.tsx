import Link from "next/link";

const MILESTONES = [
  { year: "1998", text: "Osnivanje KolMix-a" },
  { year: "2000+", text: "Širenje na regionalna tržišta" },
  { year: "2015", text: "IFS certifikat – prvi u BiH" },
  { year: "Danas", text: "150+ proizvoda, 23 tržišta" },
];

export function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-kolmix-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
          O nama
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark mb-4">
          Naša priča
        </h2>
        <p className="text-kolmix-text/80 max-w-2xl mb-12">
          Od 1998. godine KolMix donosi kvalitetne začine, supe i dresinge na vaš stol.
          Tradicija, inovacija i prvi IFS certifikat u BiH – to smo mi.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="rounded-xl bg-kolmix-neutral/60 border border-kolmix-neutral p-5"
            >
              <div className="text-2xl font-display font-bold text-kolmix-primary">
                {m.year}
              </div>
              <p className="text-kolmix-text/90 mt-1">{m.text}</p>
            </div>
          ))}
        </div>

        <Link
          href="/o-nama"
          className="inline-flex px-6 py-3 rounded-lg bg-kolmix-primary text-white font-semibold hover:bg-kolmix-primary/90 transition-colors"
        >
          Saznaj više
        </Link>
      </div>
    </section>
  );
}
