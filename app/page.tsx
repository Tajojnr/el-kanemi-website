// Build order: 1/10 — Home
// TODO(frontend/homepage): replace with real layout once Design delivers mobile-first mockups.
// Includes the 3D hero (Three.js/React Three Fiber) and prayer times widget (Aladhan API, client-side).

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <section className="px-6 py-16">
        <h1 className="font-display text-3xl text-emerald">El-Kanemi</h1>
        <p className="mt-2 text-ink/70">
          Home — 3D hero + prayer times widget go here.
        </p>
      </section>
    </main>
  );
}
