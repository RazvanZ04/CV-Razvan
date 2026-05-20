import { cv } from "@/data/cv";
import { FadeIn } from "@/components/FadeIn";

export function About() {
  return (
    <section id="about" className="py-40 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <FadeIn className="lg:col-span-4" delay={0}>
            <div className="lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold tracking-tight text-white leading-tight">
                Turning ideas into{" "}
                <span className="text-zinc-500">
                  digital reality
                </span>
              </h2>
              <div className="mt-8 h-px w-16 bg-blue-500/50" />
            </div>
          </FadeIn>

          <div className="lg:col-span-8 space-y-12">
            <FadeIn delay={0.1}>
              <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
                {cv.about}
              </p>
            </FadeIn>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { number: "2026", label: "Graduation" },
                { number: "2", label: "Projects" },
                { number: "4", label: "Volunteer Roles" },
                { number: "3", label: "Countries" },
              ].map(({ number, label }, i) => (
                <FadeIn key={label} delay={0.1 * i + 0.15}>
                  <div
                    className="group p-5 rounded-2xl bg-slate-900 border border-slate-800/60 hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 cursor-default"
                  >
                    <div className="text-2xl font-heading font-semibold text-white tracking-tight group-hover:text-blue-400 transition-colors duration-300">
                      {number}
                    </div>
                    <div className="mt-1 text-xs text-zinc-500 font-medium uppercase tracking-wide">{label}</div>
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
