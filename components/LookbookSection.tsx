"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Fancybox } from "@fancyapps/ui";
import { Expand } from "lucide-react";
import { salonData } from "@/data/salonData";

export default function LookbookSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    Fancybox.bind(el, "[data-fancybox='lookbook']", {});
    return () => {
      Fancybox.unbind(el, "[data-fancybox='lookbook']");
      Fancybox.close();
    };
  }, []);

  return (
    <section
      id="lookbook"
      className="border-b border-white/10 bg-[#0c0b0a] py-20 sm:py-24 lg:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        {/* Header */}
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#c8a97e] uppercase">
              03 / STUDIO LOOKBOOK
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.1rem,5.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.025em] text-[#f6f2eb] uppercase">
              CRAFT IN
              <span className="block text-[#c8a97e]">EVERY FRAME</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed font-medium tracking-[0.2em] text-[#f6f2eb]/65 uppercase">
            SWIPE THROUGH OUR HAIR, MEN&apos;S GROOMING, BRIDAL &amp; SKIN
            HIGHLIGHTS — CLICK ANY FRAME TO EXPAND.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="mt-12" data-aos="fade-up" data-aos-delay={80}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.15}
            autoplay={{
              delay: 3600,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 24 },
              1024: { slidesPerView: 3.15, spaceBetween: 24 },
            }}
            className="!pb-14"
          >
            {salonData.lookbook.map((item) => (
              <SwiperSlide key={item.id}>
                <a
                  href={item.image}
                  data-fancybox="lookbook"
                  data-caption={`${item.title} — ${item.tag}`}
                  className="group block border border-white/10 bg-[#141311] transition-colors hover:border-[#c8a97e]/60"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a]/85 via-transparent to-transparent" />
                    <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#0c0b0a]/75 text-[#f6f2eb] opacity-80 backdrop-blur-sm transition-all group-hover:border-[#c8a97e] group-hover:text-[#c8a97e] group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#c8a97e] uppercase">
                        {item.tag} • {item.unit}
                      </p>
                      <h3 className="font-display mt-1.5 text-lg font-bold tracking-[0.02em] text-[#f6f2eb] uppercase">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
