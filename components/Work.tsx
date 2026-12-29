import Link from "next/link";
import { projects } from "@/data/content";
import { themes } from "./themes";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="bg-ink px-5 pb-10 pt-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-lilac">Selected work</p>
          <h2 id="work-title" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Things I&apos;ve built and shipped.
          </h2>
        </div>
      </div>
      {projects.map((p, i) => {
        const t = themes[p.theme];
        return (
          <article key={p.slug} className={`${t.bg} ${t.text} px-5 py-16 sm:px-8 sm:py-20`}>
            <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <p className={`font-display text-sm font-bold uppercase tracking-[0.2em] ${t.label}`}>
                  {String(i + 1).padStart(2, "0")} · {p.label}
                </p>
                <h3 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.title}</h3>
                <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${t.sub}`}>{p.summary}</p>
                {p.shots?.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <li key={c} className={`rounded-full px-4 py-2 text-sm font-medium ${t.chip}`}>{c}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/work/${p.slug}`} className={`inline-block rounded-full px-7 py-4 font-semibold transition ${t.btn}`}>
                  Read the case study →
                </Link>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-current px-7 py-[14px] font-semibold">
                    Try the live app ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {p.demo && !p.live && (
                  <a href={p.demo} className={`inline-block rounded-full border-2 border-current px-7 py-[14px] font-semibold`}>
                    See the system screens →
                  </a>
                )}
                </div>
              </div>
              {p.shots?.length ? (
                <Link
                  href={`/work/${p.slug}`}
                  className={`group block overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10 ${i % 2 ? "lg:order-1" : ""}`}
                >
                  <img
                    src={p.shots[0].src}
                    width={p.shots[0].w}
                    height={p.shots[0].h}
                    alt={p.shots[0].alt}
                    loading="lazy"
                    className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              ) : (
                <ul className={`flex flex-wrap gap-3 ${i % 2 ? "lg:order-1 lg:justify-start" : "lg:justify-end"}`}>
                  {p.chips.map((c) => (
                    <li key={c} className={`rounded-full px-5 py-3 text-sm font-medium ${t.chip}`}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
