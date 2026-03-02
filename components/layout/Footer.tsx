import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-kolmix-footer text-kolmix-neutral/80 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="font-display font-bold text-xl text-kolmix-light mb-3">
              KolMix
            </div>
            <p className="text-sm leading-relaxed">
              Začini, supe i dresingi – 27 godina tradicije na vašem stolu.
            </p>
          </div>
          <div>
            <div className="font-semibold text-kolmix-light mb-3">Brzi linkovi</div>
            <ul className="space-y-2 text-sm">
              {["Proizvodi", "Brendovi", "O nama", "Recepti", "Kontakt"].map(
                (label) => (
                  <li key={label}>
                    <Link
                      href={`/${label.toLowerCase().replace(" ", "-")}`}
                      className="hover:text-kolmix-secondary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-kolmix-light mb-3">Kontakt</div>
            <p className="text-sm">
              kolmix.ba
              <br />
              Info i saradnja putem web forme.
            </p>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 text-center text-sm text-kolmix-neutral/60">
          © {currentYear} KolMix. Sva prava zadržana.
        </div>
      </div>
    </footer>
  );
}
