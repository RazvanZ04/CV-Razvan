import { cv } from "@/data/cv";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider">
            Career Path
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Work{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </div>

        <div className="space-y-8">
          {cv.experience.map((exp, index) => (
            <div
              key={exp.company}
              className="group relative p-8 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 hover:border-violet-200 dark:hover:border-violet-800 hover:shadow-xl hover:shadow-violet-500/5 transition-all"
            >
              <div className="absolute top-8 left-0 w-1 h-12 bg-gradient-to-b from-violet-600 to-indigo-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{exp.role}</h3>
                  <p className="text-violet-600 dark:text-violet-400 font-medium">{exp.company}</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-violet-100 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300">
                  {exp.period}
                </span>
              </div>

              <p className="text-zinc-600 dark:text-zinc-400 mb-6">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
