import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-5 py-20 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Experience</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Where I&apos;ve worked.</h2>
        <ol className="mt-12 border-l-[3px] border-lavender">
          {experience.map((e) => (
            <li key={e.role + e.when} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
              <span className="absolute -left-[11px] top-1.5 h-5 w-5 rounded-full border-4 border-white bg-brand" aria-hidden="true" />
              <p className="font-display text-sm font-bold uppercase tracking-wider text-brand">{e.when}</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{e.role}</h3>
              <p className="font-medium text-[#4A4458]">{e.where}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-[#4A4458]">{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
