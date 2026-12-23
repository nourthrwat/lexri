import { asset } from "@/lib/asset";
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./webflow.css";
import "./ix-initial.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Interactions from "@/components/webflow/Interactions";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lexri.com"),
  title: "Lexri",
  description: "Lexri",
  // Set while this is a copy of the live lexri.com, so Google does not index both
  robots: process.env.NEXT_PUBLIC_NOINDEX === "1" ? { index: false, follow: false } : undefined,
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Same as Webflow's head snippet: flags JS/touch on <html> before first paint,
// and hides animated elements until the interactions engine has started.
const headScript = `!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js wf-ix-pending",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-wf-domain="www.lexri.com" data-wf-site="65a0f6d1cf8275464b43b49e" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <link
          rel="preload"
          href={asset("/fonts/65a0f6d1cf8275464b43b51a_ClashGrotesk-Variable.ttf")}
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Suspense>
          <Navbar />
        </Suspense>
        {children}
        <Suspense>
          <Footer />
          <Interactions />
        </Suspense>
      </body>
    </html>
  );
}
