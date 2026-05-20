"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { cv } from "@/data/cv";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "/experience" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

const experienceNavItems = [
  { name: "Experience", link: "#experience" },
  { name: "Timeline", link: "#timeline" },
];

function isExternalLink(link: string) {
  return link.startsWith("/#") || link.startsWith("/");
}

export function NavbarWrapper() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isExperiencePage = pathname === "/experience";
  const currentNavItems = isExperiencePage ? experienceNavItems : navItems;

  return (
    <Navbar className="fixed inset-x-0 top-4 z-50 mx-4">
      <NavBody>
        <Link
          href="/"
          className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-heading font-semibold cursor-pointer"
        >
          <span className="text-white">
            Home
          </span>
        </Link>

        <NavItems items={currentNavItems} />

        <div className="flex items-center space-x-4">
          <NavbarButton href="#contact" variant="primary" className="text-xs font-medium cursor-pointer">
            Let&apos;s Talk
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <Link
            href="/"
            className="flex items-center space-x-2 px-2 py-1 text-sm font-heading font-semibold cursor-pointer"
          >
            <span className="text-white">
              Home
            </span>
          </Link>
          <MobileNavToggle isOpen={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)} />
        </MobileNavHeader>

        <MobileNavMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)}>
          {currentNavItems.map((item) => (
            isExternalLink(item.link) ? (
              <Link
                key={item.name}
                href={item.link}
                onClick={() => setMobileOpen(false)}
                className="w-full px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {item.name}
              </Link>
            ) : (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setMobileOpen(false)}
                className="w-full px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            )
          ))}
          <div className="w-full pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full px-4 py-2 text-center text-sm font-medium text-slate-950 bg-white rounded-lg cursor-pointer"
            >
              Let&apos;s Talk
            </a>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
