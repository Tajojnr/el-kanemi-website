const sectors = [
  "Military", "Judiciary", "Police", "Intelligence Services",
  "Customs & Immigration", "Diplomacy", "Politics & Public Service",
  "Medicine", "Academia & Research", "Islamic Scholarship & Da'wah",
  "Engineering", "Trade & Commerce",
];

export default function WhereOurGraduatesAre() {
  return (
    <section className="bg-white px-4 sm:px-6 py-16">
      <h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-emerald mb-3">
        Where Our Graduates Are
      </h2>
      <p className="mx-auto max-w-2xl text-center text-sm text-ink/60 mb-10">
        Across more than four decades, El-Kanemi graduates have gone on to serve
        Nigeria and beyond — as scholars, doctors, judges, diplomats, and leaders
        in nearly every field.
      </p>
      <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
        {sectors.map((sector) => (
          <span
            key={sector}
            className="rounded-full border border-gold/40 bg-cream px-5 py-2.5 text-sm font-medium text-ink"
          >
            {sector}
          </span>
        ))}
      </div>
    </section>
  );
}
