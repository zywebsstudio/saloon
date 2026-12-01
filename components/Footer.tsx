import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { salonData } from "@/data/salonData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080706] pt-16 pb-10 text-[#f6f2eb]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Oversized Editorial Wordmark */}
        <div className="border-b border-white/10 pb-12">
          <p className="text-[11px] font-semibold tracking-[0.34em] text-[#c8a97e] uppercase">
            {salonData.brand.established} • KORATTY, KERALA
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.03em] text-[#f6f2eb] uppercase">
            THE GLAM FACTOR
          </h2>
        </div>

        {/* Minimal 3-Column Directory */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 md:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a97e] uppercase">
              THREE DEDICATED STUDIOS
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-medium tracking-[0.16em] text-[#f6f2eb]/80 uppercase">
              <li>01 • FAMILY BEAUTY SALON (MAIN FLOOR)</li>
              <li>02 • MEN&apos;S GROOMING STUDIO (DOWNSTAIRS)</li>
              <li>03 • MAKEUP FOR HER &amp; HIM (ADJACENT UNIT)</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a97e] uppercase">
              LOCATION &amp; HOURS
            </p>
            <p className="mt-4 text-xs leading-relaxed tracking-[0.12em] text-[#f6f2eb]/80 uppercase">
              {salonData.brand.addressLine1}
              <br />
              {salonData.brand.addressLine2}
            </p>
            <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-[#c8a97e] uppercase">
              {salonData.brand.hours}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a97e] uppercase">
              BOOKINGS &amp; SOCIAL
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:+${salonData.brand.phoneDigits}`}
                className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#f6f2eb] uppercase transition-colors hover:text-[#c8a97e]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>{salonData.brand.phoneDisplay}</span>
              </a>
              <a
                href={salonData.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#f6f2eb] uppercase transition-colors hover:text-[#c8a97e]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>{salonData.brand.instagramHandle}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={salonData.brand.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#f6f2eb] uppercase transition-colors hover:text-[#c8a97e]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>OPEN GOOGLE MAPS</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[9px] lg:text-[11px] tracking-[0.22em] text-[#f6f2eb]/50 uppercase sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} THE GLAM FACTOR BEAUTY SALON • KORATTY</p>
          <p>{salonData.brand.regions}</p>
        </div>
      </div>
    </footer>
  );
}
