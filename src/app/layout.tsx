import type { Metadata } from "next";
import { DM_Sans, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { defaultMetadata } from "@/lib/metadata";
import { PageTransitionClient } from "@/components/layout/PageTransitionClient";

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
      <body className="min-h-screen flex flex-col bg-surface text-foreground font-body antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`}
        </Script>
        <Navbar />
        <main className="flex-1">
          <PageTransitionClient>
            {children}
          </PageTransitionClient>
        </main>
        <Footer />
      </body>
    </html>
  );
}