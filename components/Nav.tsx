"use client";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-brand">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="font-display text-3xl font-bold tracking-tight text-white" aria-label="Home">
          GA.
        </Link>
        <div className="hidden items-center gap-7 font-medium md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/90 transition hover:text-white">
              {l.label}
            </Link>
          ))}
          <a href={profile.cv} download className="rounded-full bg-ink px-5 py-3 font-semibold text-white transition hover:bg-black">
            Download CV
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t border-white/20 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium text-white">
              {l.label}
            </Link>
          ))}
          <a href={profile.cv} download className="mt-2 rounded-full bg-ink px-5 py-3 text-center font-semibold text-white">
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}
