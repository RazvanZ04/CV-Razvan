import type { Metadata } from "next";
import { Space_Grotesk, Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/ClientProviders";
import { LenisProvider } from "@/components/LenisProvider";
import { ViewTransitions } from "next-view-transitions";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Răzvan Juncu — Economic Informatics Student",
  description: "Portfolio of Răzvan Juncu — full-stack developer and Economic Informatics student at Alexandru Ioan Cuza University of Iași.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${archivo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-body">
        <ViewTransitions>
          <LenisProvider>
            <ClientProviders>{children}</ClientProviders>
          </LenisProvider>
        </ViewTransitions>
      </body>
    </html>
  );
}
