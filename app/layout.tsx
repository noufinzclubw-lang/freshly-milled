import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk, Manjari } from "next/font/google";
import Footer from "@/components/Footer";
import { CartDrawer } from "@/components/Cart";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import { site } from "@/data/site";
import "./globals.css";

const gloock = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const manjari = Manjari({ weight: ["400", "700"], subsets: ["malayalam"], variable: "--font-manjari", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Freshly Milled | Spice shop and mill in Pala, Kerala", template: "%s | Freshly Milled" },
  description: "Spices, flours and pantry staples from Pala, Kerala. Kashmiri chilli powder, turmeric, puttu podi, matta rice and more, by Pala Spice Company.",
};
export const viewport: Viewport = { themeColor: "#1E1F0D", viewportFit: "cover" };

/** Runs before paint: motion scenes only when the visitor has not asked for less motion or less data. */
const FILM = "if(!matchMedia(\"(prefers-reduced-motion: reduce)\").matches&&!(navigator.connection&&navigator.connection.saveData))document.documentElement.classList.add(\"film\")";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${gloock.variable} ${hanken.variable} ${manjari.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: FILM }} /></head>
      <body>
        <a href="#main" className="sr-only z-50 bg-cream-100 px-4 py-3 text-olive-950 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <CartDrawer />
        <SmoothScroll />
      </body>
    </html>
  );
}
