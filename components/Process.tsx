import { process } from "@/data/content";

export default function Process() {
  return (
    <section className="bg-brand px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/80">How I work</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">From mess to measured.</h2>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((p, i) => (
            <li key={p.step} className="rounded-3xl bg-ink p-6">
              <span className="font-display text-3xl font-bold text-lilac">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-xl font-bold">{p.step}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
