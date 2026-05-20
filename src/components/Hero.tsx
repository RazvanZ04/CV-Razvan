import { cv } from "@/data/cv";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { FadeIn } from "@/components/FadeIn";
import { Link } from "next-view-transitions";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 2.982 1.172 0 0 1.008-.322 2.982 1.172 0 0 .883-.287 1.839-.287.956 0 1.839.287 1.839.287 1.974-1.494 2.982-1.172 2.982-1.172.652 1.652.241 2.873.117 3.176.768.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function Hero() {
  return (
    <AuroraBackground className="min-h-screen">
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-semibold tracking-tight text-white mb-6 leading-[0.95]">
              {cv.name}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-xl sm:text-2xl text-blue-400 mb-8 font-normal">
              {cv.title}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="h-px w-24 bg-blue-500/50 mb-8" />
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-base text-zinc-400 max-w-2xl mb-12 leading-relaxed">
              {cv.tagline}
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row items-start gap-3 mb-12">
              <a
                href="#contact"
                className="group px-8 py-3.5 text-sm font-semibold text-slate-950 bg-white rounded-xl hover:bg-zinc-100 transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-0.5 cursor-pointer"
              >
                Get in Touch
                <span className="inline-block ml-1.5 transition-transform group-hover:translate-x-1">&rarr;</span>
              </a>
              <Link
                href="/experience"
                className="px-8 py-3.5 text-sm font-semibold text-zinc-300 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/15 hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                View My Work
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="flex items-center gap-4">
              {[
                { icon: GithubIcon, href: cv.social.github, label: "GitHub" },
                { icon: LinkedinIcon, href: cv.social.linkedin, label: "LinkedIn" },
                { icon: MailIcon, href: `mailto:${cv.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl text-zinc-500 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 hover:shadow-md hover:shadow-blue-500/10 transition-all duration-200 cursor-pointer"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-8 left-6 z-10">
        <div className="flex items-center gap-3 text-zinc-600">
          <div className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent animate-pulse" />
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
        </div>
      </div>
    </AuroraBackground>
  );
}
