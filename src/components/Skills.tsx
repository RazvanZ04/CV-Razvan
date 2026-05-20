import { cv } from "@/data/cv";
import { FadeIn } from "@/components/FadeIn";

export function Skills() {
  const sorted = [...cv.skills].sort((a, b) => b.level - a.level);
  const topSkills = sorted.slice(0, 4);
  const otherSkills = sorted.slice(4);

  return (
    <section id="skills" className="py-48 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <FadeIn className="lg:col-span-4" delay={0}>
            <div className="lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold tracking-tight text-white">
                Skills & Technologies
              </h2>
              <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                Currently building hands-on proficiency through academic projects and self-directed learning — actively expanding this skill set.
              </p>
              <div className="mt-8 h-px w-16 bg-blue-500/50" />
            </div>
          </FadeIn>

          <div className="lg:col-span-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {topSkills.map((skill, i) => (
                <FadeIn key={skill.name} delay={i * 0.08}>
                  <div
                    className="group p-6 rounded-2xl bg-slate-900 border border-slate-800/60 hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 cursor-default"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-medium text-white">
                        {skill.name}
                      </span>
                      <span className="text-sm font-mono text-blue-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {otherSkills.map((skill, i) => (
                <FadeIn key={skill.name} delay={i * 0.05 + 0.3}>
                  <div
                    className="group p-4 rounded-xl bg-slate-900/50 border border-slate-800/40 hover:border-blue-500/40 transition-all duration-200 hover:shadow-md hover:shadow-blue-500/10 cursor-default"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500/60 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
