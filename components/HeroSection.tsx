"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { salonData } from "@/data/salonData";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-white/10 bg-[#0c0b0a] pt-28 pb-0 sm:pt-36 sm:pb-0 lg:pt-40 lg:pb-0"
    >
      {/* Ambient Subtle Glow */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#c8a97e]/10 blur-[140px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Oversized Editorial Uppercase Headline */}
        <div className="mt-8 lg:mt-10">
          <h1 className="hero-stagger font-display text-[clamp(2.65rem,8.4vw,4.75rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[#f6f2eb] uppercase lg:text-[clamp(2.9rem,5.15vw,5.35rem)] lg:leading-[1.06]">
            <span className="block">{salonData.hero.headlineLines[0]}</span>
            <span className="block lg:whitespace-nowrap">
              <span className="block text-[#c8a97e] lg:inline">
                {salonData.hero.headlineLines[1]}{" "}
              </span>
              <span className="block lg:inline">
                {salonData.hero.headlineLines[2]}
              </span>
            </span>
          </h1>
        </div>

        {/* Editorial Split Grid: Copy + Framed Visual Duo */}
        <div className="mt-12 grid grid-cols-1 items-end gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="hero-stagger lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#f6f2eb]/75 sm:text-base">
              {salonData.hero.description}
            </p>

            {/* Quick 3-Unit Floor Pills */}
            <div className="mt-7 grid grid-cols-3 gap-2 border-y border-white/10 py-4 text-[8px] font-semibold tracking-[0.18em] text-[#f6f2eb]/85 uppercase sm:text-[11px]">
              <div>
                <span className="block text-[#c8a97e]">01</span>
                FAMILY FLOOR
              </div>
              <div className="border-x border-white/10 px-3">
                <span className="block text-[#c8a97e]">02</span>
                MEN&apos;S STUDIO
              </div>
              <div className="pl-2">
                <span className="block text-[#c8a97e]">03</span>
                MAKEUP ATELIER
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#spaces"
                className="inline-flex items-center justify-center gap-2.5 bg-[#c8a97e] px-7 py-4 text-xs font-bold tracking-[0.22em] text-[#0c0b0a] uppercase transition-all hover:bg-[#e6d5bc]"
              >
                <span>EXPLORE 3 STUDIOS</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#visit"
                className="inline-flex items-center justify-center gap-2.5 border border-white/25 px-7 py-4 text-xs font-semibold tracking-[0.22em] text-[#f6f2eb] uppercase transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
              >
                <span>RESERVE APPOINTMENT</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Dual Architectural Photography */}
          <div className="hero-stagger grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden border border-white/10 sm:col-span-8">
              <Image
                src={salonData.hero.heroImage}
                alt={salonData.hero.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-semibold tracking-[0.22em] text-[#f6f2eb] uppercase">
                <span>INFOPARK ROAD • KORATTY</span>
                <span className="text-[#c8a97e]">9:30 AM – 9:30 PM</span>
              </div>
            </div>

            <div className="relative hidden aspect-[3/4] overflow-hidden border border-white/10 sm:col-span-4 sm:block">
              <Image
                src={salonData.hero.secondaryImage}
                alt={salonData.hero.secondaryAlt}
                fill
                priority
                sizes="(max-width: 1024px) 33vw, 22vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a]/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 text-[10px] font-semibold tracking-[0.2em] text-[#c8a97e] uppercase">
                BRIDAL &amp; GROOM MAKEUP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Architectural Marquee */}
      <div className="mt-0 overflow-hidden border-t border-white/10 py-5 lg:mt-20">
        <div className="marquee-track flex items-center gap-10 text-xs font-semibold tracking-[0.34em] text-[#f6f2eb]/45 uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 whitespace-nowrap">
              <span>FAMILY BEAUTY SALON</span>
              <span className="text-[#c8a97e]">•</span>
              <span>DEDICATED MEN&apos;S STUDIO DOWNSTAIRS</span>
              <span className="text-[#c8a97e]">•</span>
              <span>MAKEUP FOR WOMEN &amp; MEN</span>
              <span className="text-[#c8a97e]">•</span>
              <span>HAIR BOTOX &amp; HYDRAFACIAL</span>
              <span className="text-[#c8a97e]">•</span>
              <span>BRIDAL &amp; SAREE DRAPING</span>
              <span className="text-[#c8a97e]">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
