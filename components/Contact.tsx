"use client";
import { useState } from "react";
import { profile } from "@/data/content";

const items = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone / WhatsApp", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: "Gloria Aguedu", href: profile.linkedin },
  { label: "GitHub", value: "boluwatifemi23", href: profile.github },
  { label: "CV", value: "Download PDF", href: profile.cv },
];

export default function Contact() {
  const [q, setQ] = useState("");
  const shown = items.filter((i) => (i.label + i.value).toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="contact" className="bg-ink px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-lilac">Contact</p>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Let&apos;s build something that works.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">Open to full-time, contract and remote roles in development, revenue operations and CRM.</p>
        <label htmlFor="find" className="sr-only">Filter contact options</label>
        <input
          id="find"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type to filter: email, phone, LinkedIn…"
          className="mt-10 w-full rounded-full border-2 border-line bg-night px-6 py-4 text-white placeholder:text-muted focus:border-brand focus:outline-none"
        />
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {shown.map((i) => (
            <li key={i.label}>
              <a
                href={i.href}
                target={i.href.startsWith("http") ? "_blank" : undefined}
                rel={i.href.startsWith("http") ? "noopener noreferrer" : undefined}
                download={i.label === "CV" ? true : undefined}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-display text-sm font-bold uppercase tracking-wider text-lilac">{i.label}</span>
                <span className="break-all text-lg font-medium text-white transition group-hover:text-lilac sm:text-xl">{i.value} →</span>
              </a>
            </li>
          ))}
          {shown.length === 0 && <li className="py-5 text-muted">Nothing matches. Try &quot;email&quot;.</li>}
        </ul>
      </div>
    </section>
  );
}
