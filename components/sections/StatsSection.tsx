export function StatsSection() {
  const stats = [
    { value: "150+", label: "proizvoda" },
    { value: "27", label: "godina" },
    { value: "23", label: "tržišta" },
    { value: "1.", label: "IFS u BiH" },
  ];

  return (
    <section className="py-16 md:py-20 bg-kolmix-primary relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #fff 0%, transparent 50%), radial-gradient(circle at 80% 30%, #D4870E 0%, transparent 40%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <p className="text-kolmix-secondary font-semibold tracking-[0.2em] uppercase text-sm mb-2 text-center">
          Ponosni smo na
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-12">
          KolMix u brojevima
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-kolmix-secondary">
                {stat.value}
              </div>
              <div className="text-sm text-white/80 tracking-wider uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
