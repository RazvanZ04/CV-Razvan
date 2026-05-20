import { cv } from "@/data/cv";

export function Footer() {
  return (
    <footer className="py-8 bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-zinc-500 font-body">
          &copy; {new Date().getFullYear()} {cv.name}
        </p>
        <p className="text-xs text-zinc-600 font-body">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
