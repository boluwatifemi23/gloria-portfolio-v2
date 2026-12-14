import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="bg-night px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-lilac">Skills</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">The toolbox.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="rounded-3xl border border-line bg-ink p-7">
              <h3 className="font-display text-xl font-bold text-lilac">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full bg-line px-4 py-2 text-sm text-white">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
