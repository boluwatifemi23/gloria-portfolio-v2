import Image from "next/image";
import { profile } from "@/data/content";

export default function Hero() {
  const chars = Array.from(profile.ring);
  return (
    <section id="home" className="flex flex-col lg:min-h-[calc(100svh-76px)] lg:flex-row">
      <div className="flex items-center justify-center bg-brand px-6 py-14 lg:w-1/2 lg:py-20">
        <div className="relative aspect-square w-[min(80vw,420px)]">
          <svg className="ring-spin absolute inset-0 h-full w-full" viewBox="0 0 420 420" aria-hidden="true">
            {chars.map((c, i) => (
              <text
                key={i}
                x="210"
                y="38"
                textAnchor="middle"
                transform={`rotate(${(360 / chars.length) * i} 210 210)`}
                fill="#fff"
                fontFamily="Space Grotesk, ui-monospace, monospace"
                fontSize="19"
                fontWeight="700"
              >
                {c}
              </text>
            ))}
          </svg>
          <div className="absolute left-[18%] top-[18%] aspect-square w-[64%] overflow-hidden rounded-full border-[6px] border-white">
            <Image src="/gloria.jpg" alt="Portrait of Gloria Aguedu" fill priority sizes="(max-width: 1024px) 52vw, 270px" className="object-cover" />
          </div>
        </div>
      </div>
      <div className="rise flex flex-col justify-center gap-5 bg-ink px-6 py-14 sm:px-10 lg:w-1/2 lg:px-[7%] lg:py-20">
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lilac sm:text-sm">{profile.tagline}</p>
        <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight text-lilac sm:text-7xl xl:text-8xl">
          Hi, I&apos;m Gloria.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-soft sm:text-xl">{profile.intro}</p>
        <p className="max-w-xl leading-relaxed text-muted">{profile.sub}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-brand px-7 py-4 font-semibold text-white transition hover:bg-[#4B2FD9]">
            See my work
          </a>
          <a href="#contact" className="rounded-full border-2 border-brand px-7 py-[14px] font-semibold text-white transition hover:bg-brand">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
