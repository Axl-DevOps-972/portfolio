import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base des adresses absolues (aperçus de liens, adresse canonique) : voir src/lib/site-url.ts
  metadataBase: new URL(siteUrl),
  title: site.pageTitle,
  description: site.metaDescription,
  alternates: { canonical: "/" },
  // Aperçu des liens partagés (LinkedIn, WhatsApp, Facebook…). L'image vient de opengraph-image.tsx.
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: site.initials,
    title: site.pageTitle,
    description: site.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: site.pageTitle,
    description: site.metaDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
