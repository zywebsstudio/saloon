import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Syne } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { salonData } from "@/data/salonData";
import "lenis/dist/lenis.css";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/pagination";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${salonData.brand.name} | Family Salon, Men's Studio & Makeup Atelier — Koratty`,
  description:
    "The Glam Factor Beauty Salon in Koratty, Kerala (Est. 2018) — Three dedicated adjacent spaces for Family Hair & Skin Care, Men's Grooming Downstairs, and Bridal & Groom Makeup Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#0c0b0a] text-[#f6f2eb] antialiased">
        <SmoothScroll>
          <div id="top" className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
