import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects } from "@/data/content";
import { themes } from "@/components/themes";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Gloria Aguedu` : "Case study — Gloria Aguedu", description: p?.summary };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const t = themes[p.theme];

  return (
    <>
      <Nav />
      <main>
        <header className={`${t.bg} ${t.text} px-5 py-16 sm:px-8 sm:py-24`}>
          <div className="mx-auto max-w-5xl">
            <Link href="/#work" className={`text-sm font-semibold ${t.label} hover:underline`}>← All work</Link>
            <p className={`mt-6 font-display text-sm font-bold uppercase tracking-[0.2em] ${t.label}`}>{p.label}</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">{p.title}</h1>
            <p className={`mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl ${t.sub}`}>{p.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {p.chips.map((c) => (
                <li key={c} className={`rounded-full px-5 py-3 text-sm font-medium ${t.chip}`}>{c}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className={`inline-block rounded-full px-7 py-4 font-semibold transition ${t.btn}`}>
                  Try the live app ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.demo && (
                <a href={p.demo} className={`inline-block rounded-full ${p.live ? "border-2 border-current px-7 py-[14px]" : `px-7 py-4 ${t.btn}`} font-semibold transition`}>
                  {p.live ? "Full case study ↗" : "See the system screens (demo data) →"}
                </a>
              )}
            </div>
          </div>
        </header>

        {p.shots?.length ? (
          <section aria-labelledby="screens-title" className={`${t.bg} ${t.text} px-5 pb-16 sm:px-8 sm:pb-24`}>
            <div className="mx-auto max-w-6xl">
              <h2 id="screens-title" className={`font-display text-sm font-bold uppercase tracking-[0.2em] ${t.label}`}>
                Inside the app
              </h2>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                {p.shots.map((s, k) => (
                  <figure key={s.src} className={k === 0 ? "md:col-span-2" : ""}>
                    <a href={s.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10">
                      <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading={k < 2 ? "eager" : "lazy"} className="h-auto w-full" />
                      <span className="sr-only"> (open full size in a new tab)</span>
                    </a>
                    <figcaption className={`mt-3 text-base leading-relaxed ${t.sub}`}>{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t-4 border-lavender bg-white px-5 py-16 text-ink sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-6 lg:gap-12 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-3xl font-bold">The problem</h2>
            <p className="text-lg leading-relaxed text-[#4A4458]">{p.problem}</p>
            <h2 className="font-display text-3xl font-bold">What I built</h2>
            <ul className="space-y-4">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 text-lg leading-relaxed text-[#4A4458]">
                  <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-ink px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl font-bold text-lilac">Results</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {p.results.map((r) => (
                <li key={r} className="rounded-3xl border border-line bg-night p-6 text-lg leading-relaxed">{r}</li>
              ))}
            </ul>
            <h2 className="mt-14 font-display text-3xl font-bold text-lilac">Stack</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-line px-4 py-2 text-sm">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <Link href={`/work/${next.slug}`} className="block bg-brand px-5 py-14 transition hover:bg-[#4B2FD9] sm:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/80">Next project</p>
            <p className="mt-2 font-display text-3xl font-bold sm:text-5xl">{next.title} →</p>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
