import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { fr } from "./connectcard-content";
import { pageMetadata, siteUrl } from "./site-metadata";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { ScrollReveal } from "./components/scroll-reveal";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  ...pageMetadata({ title: fr.meta.title, description: fr.meta.description, path: "/" }),
  metadataBase: new URL(siteUrl),
  applicationName: fr.nav.brand,
  keywords: [...fr.meta.keywords],
  creator: fr.nav.brand,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f2f0e7",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans`}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollReveal />
      </body>
    </html>
  );
}
