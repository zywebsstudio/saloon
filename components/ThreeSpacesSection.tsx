import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { salonData } from "@/data/salonData";

export default function ThreeSpacesSection() {
  return (
    <section
      id="spaces"
      className="border-b border-white/10 bg-[#11100e] py-10 sm:py-24 lg:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#c8a97e] uppercase">
              01 / THREE ADJACENT SPECIALTY STUDIOS
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.1rem,5.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.025em] text-[#f6f2eb] uppercase">
              ONE ADDRESS.
              <span className="block text-[#c8a97e]">THREE DEDICATED SPACES.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#f6f2eb]/70">
            Thoughtfully separated side-by-side and across levels in Koratty so
            families, gentlemen, brides, and grooms each enjoy dedicated
            specialists and privacy.
          </p>
        </div>

        {/* 3 Space Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {salonData.spaces.map((space, idx) => (
            <article
              key={space.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="group flex flex-col justify-between border border-white/10 bg-[#161412] transition-colors duration-300 hover:border-[#c8a97e]/60"
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[4/5] overflow-hidden border-b border-white/10">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161412] via-[#161412]/15 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="border border-white/20 bg-[#0c0b0a]/80 px-3 py-1 text-[10px] font-bold tracking-[0.24em] text-[#c8a97e] uppercase backdrop-blur-sm">
                      {space.index} • {space.audience}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-semibold tracking-[0.26em] text-[#c8a97e] uppercase">
                      {space.level}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl leading-tight font-bold tracking-[-0.01em] text-[#f6f2eb] uppercase sm:text-3xl">
                    {space.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold tracking-[0.24em] text-[#c8a97e] uppercase">
                    {space.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#f6f2eb]/70">
                    {space.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                    {space.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between text-[11px] font-semibold tracking-[0.2em] text-[#f6f2eb]/85 uppercase"
                      >
                        <span>{item}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card CTA */}
              <div className="border-t border-white/10 px-6 py-4 sm:px-7">
                <a
                  href={`https://wa.me/${salonData.brand.phoneDigits}?text=${encodeURIComponent(
                    `Hello The Glam Factor, I would like to book an appointment at your ${space.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs font-bold tracking-[0.22em] text-[#c8a97e] uppercase transition-colors group-hover:text-[#f6f2eb]"
                >
                  <span>BOOK THIS STUDIO</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
