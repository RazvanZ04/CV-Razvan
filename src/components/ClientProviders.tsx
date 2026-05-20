"use client";

import { Preloader } from "@/components/Preloader";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return <Preloader>{children}</Preloader>;
}
