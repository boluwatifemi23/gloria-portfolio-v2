import type { Project } from "@/data/content";

export const themes: Record<Project["theme"], { bg: string; text: string; sub: string; label: string; chip: string; btn: string }> = {
  purple:   { bg: "bg-brand",    text: "text-white", sub: "text-white/90",   label: "text-white/80", chip: "bg-white/15 text-white", btn: "bg-ink text-white hover:bg-black" },
  deep:     { bg: "bg-deep",     text: "text-white", sub: "text-soft",       label: "text-lilac",    chip: "bg-white/10 text-white", btn: "bg-white text-deep hover:bg-lavender" },
  black:    { bg: "bg-ink",      text: "text-white", sub: "text-muted",      label: "text-lilac",    chip: "bg-line text-white",     btn: "bg-brand text-white hover:bg-[#4B2FD9]" },
  white:    { bg: "bg-white",    text: "text-ink",   sub: "text-[#4A4458]",  label: "text-brand",    chip: "bg-lavender text-deep",  btn: "bg-brand text-white hover:bg-[#4B2FD9]" },
  lavender: { bg: "bg-lavender", text: "text-ink",   sub: "text-[#4A4458]",  label: "text-brand",    chip: "bg-white text-deep",     btn: "bg-ink text-white hover:bg-black" },
  night:    { bg: "bg-night",    text: "text-white", sub: "text-muted",      label: "text-lilac",    chip: "bg-line text-white",     btn: "bg-brand text-white hover:bg-[#4B2FD9]" },
};
