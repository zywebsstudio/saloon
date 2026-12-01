"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star } from "lucide-react";
import { salonData } from "@/data/salonData";

export default function HeritageSection() {
  return (
    <section className="border-b border-white/10 bg-[#11100e] py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Uppercase Stat Grid */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-2 gap-8 border-b border-white/10 pb-14 lg:grid-cols-4"
        >
          {salonData.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-extrabold tracking-tight text-[#c8a97e] uppercase sm:text-5xl lg:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-[#f6f2eb]/70 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Client Stories Header */}
        <div
          data-aos="fade-up"
          className="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#c8a97e] uppercase">
              04 / TRUSTED ACROSS KERALA
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.8vw,4rem)] leading-[0.95] font-extrabold tracking-[-0.025em] text-[#f6f2eb] uppercase">
              CLIENT
              <span className="block text-[#c8a97e]">IMPRESSIONS</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed font-medium tracking-[0.18em] text-[#f6f2eb]/65 uppercase">
            {salonData.brand.regions}
          </p>
        </div>

        {/* Swiper Editorial Testimonial Carousel */}
        <div className="mt-12" data-aos="fade-up" data-aos-delay={80}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.08}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="!pb-14"
          >
            {salonData.reviews.map((review) => (
              <SwiperSlide key={review.author} className="!h-auto">
                <blockquote className="flex h-full flex-col justify-between border border-white/10 bg-[#161412] p-7 transition-colors hover:border-[#c8a97e]/50 sm:p-8">
                  <div>
                    <div className="flex items-center gap-1 text-[#c8a97e]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-[#c8a97e]"
                        />
                      ))}
                    </div>
                    <p className="font-serif-luxury mt-6 text-xl leading-relaxed text-[#f6f2eb]/90 italic">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-display text-sm font-bold tracking-[0.18em] text-[#f6f2eb] uppercase">
                      {review.author}
                    </p>
                    <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#c8a97e] uppercase">
                      {review.service}
                    </p>
                  </footer>
                </blockquote>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
