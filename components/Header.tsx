"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { salonData } from "@/data/salonData";

const navLinks = [
  { num: "01", label: "SPACES", href: "#spaces" },
  { num: "02", label: "SERVICES", href: "#services" },
  { num: "03", label: "LOOKBOOK", href: "#lookbook" },
  { num: "04", label: "VISIT", href: "#visit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0c0b0a]/90 backdrop-blur-md"
          : "border-b border-white/5 bg-[#0c0b0a]/60 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Monogram & Wordmark */}
          <a href="#top" className="group flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c8a97e]/50 bg-[#141311] font-serif-luxury text-sm font-semibold tracking-widest text-[#c8a97e] transition-colors group-hover:border-[#c8a97e] group-hover:bg-[#c8a97e] group-hover:text-[#0c0b0a]">
              {salonData.brand.monogram}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-[#f6f2eb] uppercase sm:text-base">
                {salonData.brand.name}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.26em] text-[#c8a97e] uppercase">
                KORATTY • EST. 2018
              </span>
            </div>
          </a>

          {/* Desktop Editorial Nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#f6f2eb]/75 uppercase transition-colors hover:text-[#c8a97e]"
              >
                <span className="text-[10px] text-[#c8a97e]/70">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href={`tel:+${salonData.brand.phoneDigits}`}
              className="hidden items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#f6f2eb]/80 uppercase transition-colors hover:text-[#c8a97e] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#c8a97e]" />
              <span>{salonData.brand.phoneDisplay}</span>
            </a>
            <a
              href="#visit"
              className="inline-flex items-center gap-2 border border-[#c8a97e] bg-[#c8a97e] px-5 py-2.5 text-[11px] font-bold tracking-[0.22em] text-[#0c0b0a] uppercase transition-all hover:bg-transparent hover:text-[#c8a97e]"
            >
              <span>BOOK SLOT</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#f6f2eb] transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 pb-3 text-sm font-semibold tracking-[0.22em] text-[#f6f2eb] uppercase hover:text-[#c8a97e]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#c8a97e]">{item.num}</span>
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:+${salonData.brand.phoneDigits}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-white/20 px-4 py-3 text-xs font-semibold tracking-[0.2em] text-[#f6f2eb] uppercase"
                >
                  <Phone className="h-3.5 w-3.5 text-[#c8a97e]" />
                  <span>{salonData.brand.phoneDisplay}</span>
                </a>
                <a
                  href="#visit"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#c8a97e] px-4 py-3 text-xs font-bold tracking-[0.2em] text-[#0c0b0a] uppercase"
                >
                  <span>BOOK APPOINTMENT</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
