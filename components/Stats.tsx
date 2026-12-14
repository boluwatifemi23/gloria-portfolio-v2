import { stats } from "@/data/content";

const borders = ["border-brand", "border-lilac", "border-white", "border-[#9F8CFF]"];

export default function Stats() {
  return (
    <section className="bg-ink px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.value} className={`border-t-[3px] pt-5 ${borders[i % borders.length]}`}>
            <div className="font-display text-5xl font-bold">{s.value}</div>
            <p className="mt-2 leading-relaxed text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
