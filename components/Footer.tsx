import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-brand px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm font-medium text-white sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name} · Lagos, Nigeria</p>
        <div className="flex gap-6">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
          <a href={`mailto:${profile.email}`} className="hover:underline">Email</a>
        </div>
      </div>
    </footer>
  );
}
