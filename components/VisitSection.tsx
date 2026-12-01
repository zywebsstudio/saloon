"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { salonData, type SpaceId } from "@/data/salonData";

const studioOptions: { id: SpaceId; label: string }[] = [
  { id: "family", label: "01 • FAMILY BEAUTY SALON" },
  { id: "mens", label: "02 • MEN'S GROOMING STUDIO (DOWNSTAIRS)" },
  { id: "makeup", label: "03 • MAKEUP FOR HER & HIM (ADJACENT)" },
];

export default function VisitSection() {
  const [name, setName] = useState("");
  const [studio, setStudio] = useState<SpaceId>("family");
  const [serviceNote, setServiceNote] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const chosen =
      studioOptions.find((item) => item.id === studio)?.label ?? "FAMILY SALON";
    const message = [
      "Hello The Glam Factor (Koratty),",
      `Name: ${name.trim() || "Guest"}`,
      `Studio: ${chosen}`,
      `Service / Preferred Time: ${serviceNote.trim() || "Appointment Inquiry"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${salonData.brand.phoneDigits}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="visit"
      className="bg-[#f6f2eb] py-20 text-[#12100e] sm:py-24 lg:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Address, Hours & Direct Channels */}
          <div data-aos="fade-up" className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.3em] text-[#7c6038] uppercase">
              05 / VISIT &amp; RESERVATIONS
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[0.94] font-extrabold tracking-[-0.025em] text-[#12100e] uppercase">
              BOOK YOUR
              <span className="block text-[#7c6038]">STUDIO VISIT</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5c554c]">
              Walk in or reserve ahead on Infopark Road, Koratty. Select the
              exact floor or adjacent makeup studio below to confirm via
              WhatsApp in seconds.
            </p>

            <div className="mt-10 space-y-6 border-t border-black/12 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7c6038]" />
                <div>
                  <p className="text-[11px] font-bold tracking-[0.24em] text-[#7c6038] uppercase">
                    LOCATION
                  </p>
                  <p className="mt-1 text-xs leading-relaxed font-semibold tracking-[0.14em] text-[#12100e] uppercase">
                    {salonData.brand.addressLine1}
                    <br />
                    {salonData.brand.addressLine2}
                  </p>
                  <a
                    href={salonData.brand.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#7c6038] uppercase underline underline-offset-4 hover:text-[#12100e]"
                  >
                    <span>VIEW DIRECTIONS</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7c6038]" />
                <div>
                  <p className="text-[11px] font-bold tracking-[0.24em] text-[#7c6038] uppercase">
                    OPENING HOURS
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#12100e] uppercase">
                    {salonData.brand.hours}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href={`tel:+${salonData.brand.phoneDigits}`}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#12100e] uppercase hover:text-[#7c6038]"
                >
                  <Phone className="h-4 w-4 text-[#7c6038]" />
                  <span>{salonData.brand.phoneDisplay}</span>
                </a>
                <a
                  href={salonData.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#12100e] uppercase hover:text-[#7c6038]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#7c6038]" />
                  <span>{salonData.brand.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Instant Booking Card */}
          <div data-aos="fade-up" data-aos-delay={100} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border border-black/15 bg-[#fbf8f3] p-6 sm:p-10"
            >
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#7c6038] uppercase">
                INSTANT WHATSAPP APPOINTMENT
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.01em] text-[#12100e] uppercase sm:text-3xl">
                SELECT YOUR STUDIO
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-[10px] font-bold tracking-[0.24em] text-[#5c554c] uppercase"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ENTER YOUR NAME"
                    className="mt-2 w-full border border-black/20 bg-white px-4 py-3.5 text-xs font-medium tracking-[0.12em] text-[#12100e] uppercase placeholder:text-[#5c554c]/50 focus:border-[#12100e] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[10px] font-bold tracking-[0.24em] text-[#5c554c] uppercase">
                    CHOOSE UNIT
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5">
                    {studioOptions.map((option) => {
                      const selected = studio === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setStudio(option.id)}
                          className={`cursor-pointer border px-4 py-3 text-left text-[11px] font-bold tracking-[0.18em] uppercase transition-all ${
                            selected
                              ? "border-[#12100e] bg-[#12100e] text-[#f6f2eb]"
                              : "border-black/15 bg-white text-[#12100e] hover:border-[#12100e]"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-note"
                    className="block text-[10px] font-bold tracking-[0.24em] text-[#5c554c] uppercase"
                  >
                    RITUAL &amp; PREFERRED DATE / TIME
                  </label>
                  <input
                    id="service-note"
                    type="text"
                    value={serviceNote}
                    onChange={(e) => setServiceNote(e.target.value)}
                    placeholder="E.G. BUTTERFLY CUT / SKIN FADE / BRIDAL TRIAL"
                    className="mt-2 w-full border border-black/20 bg-white px-4 py-3.5 text-xs font-medium tracking-[0.12em] text-[#12100e] uppercase placeholder:text-[#5c554c]/50 focus:border-[#12100e] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#12100e] px-6 py-4 text-xs font-bold tracking-[0.24em] text-[#f6f2eb] uppercase transition-colors hover:bg-[#7c6038]"
                >
                  <span>CONFIRM ON WHATSAPP</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
