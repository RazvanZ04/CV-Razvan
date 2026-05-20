import { cv } from "@/data/cv";
import { FadeIn } from "@/components/FadeIn";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-48 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <FadeIn className="lg:col-span-4" delay={0}>
            <div className="lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold tracking-tight text-white">
                Featured Projects
              </h2>
              <div className="mt-8 h-px w-16 bg-blue-500/50" />
            </div>
          </FadeIn>

          <div className="lg:col-span-8 space-y-6">
            {cv.projects.map((project, i) => (
              <FadeIn key={project.name} delay={i * 0.12}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-8 rounded-2xl bg-slate-900 border border-slate-800/60 hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 gap-6 cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-mono text-blue-400/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl font-heading font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ArrowIcon className="w-5 h-5 text-zinc-600 group-hover:text-blue-400 transition-all shrink-0 -translate-y-0 translate-x-0 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
