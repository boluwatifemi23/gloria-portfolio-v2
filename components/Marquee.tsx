import { marquee } from "@/data/content";

export default function Marquee() {
  const line = marquee.join("  ·  ") + "  ·  ";
  return (
    <div aria-hidden="true" className="overflow-hidden whitespace-nowrap bg-white py-4 font-display text-lg font-bold uppercase text-ink sm:text-xl">
      <div className="marquee inline-block">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}
