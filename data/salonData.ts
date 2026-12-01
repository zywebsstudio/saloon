export type SpaceId = "family" | "mens" | "makeup";

export interface SalonSpace {
  id: SpaceId;
  index: string;
  level: string;
  title: string;
  subtitle: string;
  audience: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  category: "hair" | "mens" | "makeup" | "skin";
  unit: string;
  name: string;
  details: string;
  duration: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  tag: string;
  unit: string;
  image: string;
  alt: string;
}

export const salonData = {
  brand: {
    name: "THE GLAM FACTOR",
    monogram: "GF",
    tagline: "FAMILY BEAUTY SALON • MEN'S STUDIO • MAKEUP ATELIER",
    established: "SINCE 2018",
    rating: "4.6 / 5",
    reviewsCount: "47+ GOOGLE REVIEWS",
    clientsCount: "5,000+ HAPPY CLIENTS",
    phoneDisplay: "+91 90727 87826",
    phoneDigits: "919072787826",
    instagramHandle: "@glamfactorbeauty_",
    instagramUrl: "https://www.instagram.com/glamfactorbeauty_/",
    hours: "MON – SUN • 9:30 AM – 9:30 PM",
    addressLine1: "KORATTY – NALUKETTU RD, JAMUNA NAGAR / INFOPARK ROAD",
    addressLine2: "OPP. MAMHS SCHOOL, KORATTY, KERALA 680308",
    regions: "SERVING KORATTY, CHALAKUDY, ANGAMALY & THRISSUR",
    mapQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Glam+Factor+Beauty+Salon+Koratty+Kerala+680308",
  },
  hero: {
    eyebrow: "KORATTY • THREE ADJACENT STUDIOS • EST. 2018",
    headlineLines: ["CRAFTED", "FOR HER,", "HIM & FAMILY"],
    description:
      "An architectural trio of dedicated studios on Infopark Road, Koratty — uniting a Family Beauty Lounge, an exclusive downstairs Men's Grooming Studio, and an adjacent Makeup Atelier for women and men.",
    heroImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85",
    heroAlt: "The Glam Factor luxury beauty salon architectural interior",
    secondaryImage:
      "https://images.unsplash.com/photo-1758613653786-a954a5e11281?auto=format&fit=crop&w=1200&q=85",
    secondaryAlt: "Bridal and editorial makeup artistry at The Glam Factor",
  },
  spaces: [
    {
      id: "family" as SpaceId,
      index: "01",
      level: "MAIN SALON • FAMILY FLOOR",
      title: "FAMILY BEAUTY SALON",
      subtitle: "WOMEN, KIDS & FAMILY CARE",
      audience: "UNISEX & FAMILY",
      description:
        "Our flagship salon floor crafted for women, kids, and families — featuring butterfly and layered haircuts, botanical hair spas, hair botox, smoothening, HydraFacials, and nail artistry.",
      highlights: [
        "BUTTERFLY & LAYER CUTS",
        "HAIR BOTOX & SMOOTHENING",
        "HYDRAFACIAL & NAIL CARE",
      ],
      image:
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85",
      alt: "Stylist performing signature blow-dry in the Family Beauty Salon",
    },
    {
      id: "mens" as SpaceId,
      index: "02",
      level: "LOWER FLOOR • DEDICATED WING",
      title: "MEN'S GROOMING STUDIO",
      subtitle: "PRIVATE BARBER & FADE LOUNGE",
      audience: "EXCLUSIVELY FOR MEN",
      description:
        "A dedicated men's grooming sanctuary located right downstairs with complete privacy — tailored skin fades, mullet fades, precision beard sculpting, scalp therapy, and classic grooming.",
      highlights: [
        "SKIN FADE & MULLET FADE",
        "BEARD SCULPT & HOT TOWEL",
        "DETAN & SCALP RITUALS",
      ],
      image:
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85",
      alt: "Precision shear work and beard grooming inside the Men's Studio",
    },
    {
      id: "makeup" as SpaceId,
      index: "03",
      level: "ADJACENT STUDIO • BRIDAL & GROOM",
      title: "MAKEUP FOR HER & HIM",
      subtitle: "BRIDAL, GROOM & SOFT GLAM",
      audience: "WOMEN & MEN",
      description:
        "Situated right beside our main lounge, our dedicated makeup studio delivers camera-ready bridal transformations, refined groom grooming, soft glam party looks, saree draping, and garment steaming.",
      highlights: [
        "BRIDAL & PARTY MAKEUP",
        "GROOM SKIN & HAIR FINISH",
        "SAREE DRAPING & STEAMING",
      ],
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      alt: "Bridal makeover and traditional saree draping in the Makeup Studio",
    },
  ] satisfies SalonSpace[],
  services: [
    {
      id: "s1",
      category: "hair",
      unit: "FAMILY SALON",
      name: "SIGNATURE HAIRCUTS & BLOW-DRY",
      details: "Butterfly, feather layers, kids precision cuts & bouncy blowout styling",
      duration: "45 MIN",
    },
    {
      id: "s2",
      category: "hair",
      unit: "FAMILY SALON",
      name: "HAIR BOTOX, KERATIN & SMOOTHENING",
      details: "Restorative frizz control, gloss infusions & global hair colouring",
      duration: "120 MIN",
    },
    {
      id: "s3",
      category: "hair",
      unit: "FAMILY SALON",
      name: "NOURISHING HAIR WASH & SPA",
      details: "Deep scalp hydration, steam therapy & restorative botanical masks",
      duration: "60 MIN",
    },
    {
      id: "s4",
      category: "mens",
      unit: "MEN'S STUDIO",
      name: "DESIGNER FADES & MULLET FADES",
      details: "Precision skin fade, textured crop, scissor cut & styling finish",
      duration: "45 MIN",
    },
    {
      id: "s5",
      category: "mens",
      unit: "MEN'S STUDIO",
      name: "BEARD ARCHITECTURE & SHAVE RITUAL",
      details: "Razor-sharp beard line-up, soothing hot towel & charcoal facial clean-up",
      duration: "35 MIN",
    },
    {
      id: "s6",
      category: "makeup",
      unit: "MAKEUP STUDIO",
      name: "BRIDAL & RECEPTION MAKEOVER",
      details: "HD & airbrush bridal glam, hair styling, flower setting & saree draping",
      duration: "180 MIN",
    },
    {
      id: "s7",
      category: "makeup",
      unit: "MAKEUP STUDIO",
      name: "GROOM MAKEUP & EVENT GROOMING",
      details: "Natural camera-ready skin correction, hair setting & outfit steaming",
      duration: "60 MIN",
    },
    {
      id: "s8",
      category: "makeup",
      unit: "MAKEUP STUDIO",
      name: "SOFT GLAM, SAREE DRAPING & ROLLING",
      details: "Party makeup for guests plus crisp saree pleating, rolling & steaming",
      duration: "90 MIN",
    },
    {
      id: "s9",
      category: "skin",
      unit: "FAMILY & MEN",
      name: "HYDRAFACIAL & RADIANCE FACIALS",
      details: "Deep pore hydro-dermabrasion, classic facials & relaxing face massage",
      duration: "60 MIN",
    },
    {
      id: "s10",
      category: "skin",
      unit: "FAMILY SALON",
      name: "MANICURE, PEDICURE & THREADING",
      details: "Cuticle care, polish rituals, foot spa & precision brow shaping",
      duration: "50 MIN",
    },
  ] satisfies ServiceItem[],
  lookbook: [
    {
      id: "l1",
      title: "ARCHITECTURAL STUDIO LOUNGE",
      tag: "FAMILY SALON",
      unit: "UPPER LEVEL",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85",
      alt: "Modern hair salon chairs and tall daylight mirrors",
    },
    {
      id: "l2",
      title: "GLOSSY WAVES & COLOR ARTISTRY",
      tag: "HAIR STUDIO",
      unit: "FAMILY SALON",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=85",
      alt: "Glossy dimensional balayage waves",
    },
    {
      id: "l3",
      title: "DOWNSTAIRS GENTLEMEN'S CLUB",
      tag: "MEN'S STUDIO",
      unit: "LOWER LEVEL",
      image:
        "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1400&q=85",
      alt: "Dedicated men's grooming chairs and barbershop lounge",
    },
    {
      id: "l4",
      title: "PRECISION FADE & BLOWOUT",
      tag: "MEN'S GROOMING",
      unit: "LOWER LEVEL",
      image:
        "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1400&q=85",
      alt: "Men's fade haircut and styling finish",
    },
    {
      id: "l5",
      title: "STUDIO MAKEUP FOR HER & HIM",
      tag: "MAKEUP ATELIER",
      unit: "ADJACENT UNIT",
      image:
        "https://images.unsplash.com/photo-1758613653786-a954a5e11281?auto=format&fit=crop&w=1400&q=85",
      alt: "Makeup artist blending complexion with studio brush",
    },
    {
      id: "l6",
      title: "HYDRAFACIAL & BOTANICAL GLOW",
      tag: "SKIN CLINIC",
      unit: "SPA SUITE",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
      alt: "Calming facial mask treatment at spa",
    },
    {
      id: "l7",
      title: "MANICURE & NAIL FINISHING",
      tag: "NAIL BAR",
      unit: "FAMILY SALON",
      image:
        "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=1400&q=85",
      alt: "Refined manicure and gel polish close-up",
    },
    {
      id: "l8",
      title: "PRO BRUSHES & CURATED PIGMENTS",
      tag: "BRIDAL KIT",
      unit: "MAKEUP ATELIER",
      image:
        "https://images.unsplash.com/photo-1487412840181-f63f62e6a0ee?auto=format&fit=crop&w=1400&q=85",
      alt: "Professional makeup brush collection",
    },
  ] satisfies LookbookItem[],
  stats: [
    { value: "2018", label: "ESTABLISHED IN KORATTY" },
    { value: "03", label: "CONNECTED SPECIALTY STUDIOS" },
    { value: "5,000+", label: "CLIENTS ACROSS THRISSUR & ERNAKULAM" },
    { value: "4.6★", label: "GOOGLE RATING • 47+ REVIEWS" },
  ],
  reviews: [
    {
      author: "ANJALI MENON",
      service: "BRIDAL & SAREE DRAPING",
      quote:
        "Having the makeup studio right next to the family floor made our entire wedding morning effortless — calm lighting, flawless soft glam, and crisp saree draping.",
    },
    {
      author: "ROHIT VARGHESE",
      service: "MEN'S STUDIO • FADE & BEARD",
      quote:
        "Love that the men's section is completely separate downstairs. Clean fades, zero rush, and top-tier hygiene every single visit.",
    },
    {
      author: "SNEHA THOMAS",
      service: "HAIR BOTOX & HYDRAFACIAL",
      quote:
        "My go-to spot in Koratty since 2019. My husband heads downstairs while I get my hair spa and facial done — genuinely three thoughtful spaces under one roof.",
    },
    {
      author: "ARJUN KRISHNAN",
      service: "GROOM MAKEUP & STYLING",
      quote:
        "Booked my wedding groom touch-up and hair styling in their adjacent makeup studio. Natural skin finish on camera with zero heaviness.",
    },
    {
      author: "MEERA NAIR",
      service: "BUTTERFLY CUT & HAIR SPA",
      quote:
        "Came from Chalakudy for a butterfly cut and botanical spa — the stylists listen carefully and the finish stayed bouncy for days.",
    },
    {
      author: "DEVIKA JOSE",
      service: "SOFT GLAM & MANICURE",
      quote:
        "Visited for my sister's engagement look and nail care. Minimal wait time, spotless stations, and refined soft-glam artistry.",
    },
  ],
};
