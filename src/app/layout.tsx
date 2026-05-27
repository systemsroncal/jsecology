import type { Metadata } from "next";
import { DM_Sans, Source_Sans_3 } from "next/font/google";
import dynamic from "next/dynamic";
import Script from "next/script";
import { defaultMetadata } from "@/lib/metadata";
import "./globals.css";

const Navbar = dynamic(
  () => import("@/components/layout/Navbar").then((m) => m.Navbar),
  { loading: () => <header className="h-16 shrink-0" aria-hidden="true" /> }
);

const Footer = dynamic(
  () => import("@/components/layout/Footer").then((m) => m.Footer),
  { loading: () => <footer className="h-24 shrink-0" aria-hidden="true" /> }
);

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-general-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script src="/theme-init.js" strategy="beforeInteractive" />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-foreground font-body antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
