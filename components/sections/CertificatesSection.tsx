const CERTIFICATES = [
  { id: "ifs", name: "IFS", description: "Prvi IFS certifikat u BiH" },
  { id: "haccp", name: "HACCP", description: "Sigurnost hrane" },
  { id: "halal", name: "HALAL", description: "Halal certificiran" },
  { id: "sa8000", name: "SA 8000", description: "Društvena odgovornost" },
];

export function CertificatesSection() {
  return (
    <section className="py-16 md:py-20 bg-kolmix-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-kolmix-secondary font-semibold tracking-[0.2em] uppercase text-sm mb-2 text-center">
          Kvaliteta i standardi
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-light text-center mb-12">
          Naši certifikati
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl bg-white/5 border border-white/10 p-6 text-center hover:bg-white/10 hover:border-kolmix-secondary/50 transition-all duration-300"
            >
              <div className="text-2xl font-display font-bold text-kolmix-secondary mb-2">
                {cert.name}
              </div>
              <p className="text-sm text-kolmix-light/80">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
