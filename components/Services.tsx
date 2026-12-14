import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="about" className="bg-white px-5 py-20 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">What I do</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          I build the product, the system and the process behind it.
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div key={s.title} className="rounded-3xl bg-lavender p-7 transition hover:-translate-y-1">
              <div className="font-display text-4xl font-bold text-brand">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-[#4A4458]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
