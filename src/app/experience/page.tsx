import { NavbarWrapper } from "@/components/Navbar";
import { cv } from "@/data/cv";
import { Timeline } from "@/components/ui/timeline";
import { AuroraBackground } from "@/components/ui/aurora-background";
import ExperienceDraggableCards from "@/components/ExperienceDraggableCards";

export default function ExperiencePage() {
  const timelineData = cv.experience.map((exp, index) => ({
    title: exp.period,
    content: (
      <div key={index}>
        <h3 className="text-xl font-heading font-semibold text-white mb-1 tracking-tight">
          {exp.role}
        </h3>
        <p className="text-sm text-zinc-500 font-medium mb-4">
          {exp.company}
        </p>
        <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
          {exp.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {exp.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 text-zinc-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <AuroraBackground className="min-h-screen">
      <NavbarWrapper />
      <div className="relative z-10 w-full">
        <div id="experience" className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10 pt-24">
          <h2 className="text-lg md:text-4xl mb-4 text-white max-w-4xl font-heading font-semibold tracking-tight">
            Experience & Volunteering
          </h2>
          <p className="text-zinc-500 text-sm md:text-base max-w-md mb-10">
            My professional and extracurricular journey. From hands-on projects to volunteering initiatives, each experience has contributed to my skill development and professional growth.
          </p>
        </div>

        <ExperienceDraggableCards />

        <div id="timeline" className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10 pt-10">
          <Timeline data={timelineData} />
        </div>
      </div>
    </AuroraBackground>
  );
}
