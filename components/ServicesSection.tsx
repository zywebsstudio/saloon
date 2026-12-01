"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { salonData, type ServiceItem } from "@/data/salonData";

type FilterKey = "all" | ServiceItem["category"];

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "ALL RITUALS" },
  { key: "hair", label: "HAIR & SPA" },
  { key: "mens", label: "MEN'S STUDIO" },
  { key: "makeup", label: "MAKEUP & BRIDAL" },
  { key: "skin", label: "SKIN & NAILS" },
];

export default function ServicesSection() {
  const [active, setActive] = useState<FilterKey>("all");

  const visibleServices =
    active === "all"
      ? salonData.services
      : salonData.services.filter((s) => s.category === active);

  return (
    <section
      id="services"
      className="overflow-x-hidden bg-[#f6f2eb] py-20 text-[#12100e] sm:py-24 lg:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-bold tracking-[0.3em] text-[#7c6038] uppercase">
              02 / CURATED SERVICE MENU
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.1rem,5.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.025em] text-[#12100e] uppercase">
              SIGNATURE
              <span className="block text-[#7c6038]">TREATMENTS</span>
            </h2>
          </div>

          {/* Filter Tabs — horizontal scroll on mobile, wrapped on tablet/desktop */}
          <div className="-mx-4 flex min-w-0 items-center gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {filters.map((tab) => {
              const isSelected = active === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActive(tab.key)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap border px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition-all ${
                    isSelected
                      ? "border-[#12100e] bg-[#12100e] text-[#f6f2eb]"
                      : "border-black/15 bg-transparent text-[#12100e]/75 hover:border-[#12100e] hover:text-[#12100e]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural List Rows */}
        <div className="divide-y divide-black/12 border-b border-black/12">
          {visibleServices.map((service, index) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(index * 45, 240)}
              className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-black/[0.025] md:grid-cols-12 md:gap-6 md:px-3"
            >
              <div className="flex items-center gap-4 md:col-span-5">
                <span className="font-serif-luxury text-lg font-semibold text-[#7c6038] italic">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.26em] text-[#7c6038] uppercase">
                    {service.unit}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold tracking-[0.02em] text-[#12100e] uppercase sm:text-xl">
                    {service.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#5c554c] md:col-span-5">
                {service.details}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#12100e]/65 uppercase">
                  {service.duration}
                </span>
                <a
                  href={`https://wa.me/${salonData.brand.phoneDigits}?text=${encodeURIComponent(
                    `Hi The Glam Factor, I would like to inquire about ${service.name} (${service.unit}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${service.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center border border-black/20 text-[#12100e] transition-all group-hover:border-[#12100e] group-hover:bg-[#12100e] group-hover:text-[#f6f2eb]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
