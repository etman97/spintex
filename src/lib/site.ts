import type { Metadata } from "next";

/**
 * Public address of the site, used for canonical links, the sitemap, robots.txt,
 * llms.txt and structured data. Set SITE_URL in hPanel (e.g. https://spin-tex.com)
 * once your own domain is connected, then rebuild.
 */
export const SITE_URL = (
  process.env.SITE_URL || "https://spotless-mediumaquamarine-ferret-43.hostingersite.com"
).replace(/\/+$/, "");

export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const PAGES = ["home", "about", "product", "contact"] as const;
export type PageKey = (typeof PAGES)[number];

export const COMPANY = {
  name: "Spintex",
  legalName: "Spintex Company for Spinning and Weaving",
  email: "info@spin-tex.com",
  phone: "+201286202418",
  address: {
    street: "Industrial Gatherings City, Plot No. 1P01 & N3 (formerly Zizinia)",
    locality: "10th of Ramadan City",
    region: "Sharqia",
    country: "EG",
  },
  facebook: "https://www.facebook.com/profile.php?id=100069840334709",
};

const COPY: Record<PageKey, Record<Locale, { title: string; description: string }>> = {
  home: {
    en: {
      title: "Spintex | Cotton Yarn Spinning Mill in Egypt",
      description:
        "Spintex spins premium cotton yarn in 10th of Ramadan City, Egypt: carded compact and combed yarns in many counts, 26,000+ spindles, 300+ staff and 500+ tons exported.",
    },
    ar: {
      title: "سبينتكس | مصنع غزل خيوط القطن في مصر",
      description:
        "سبينتكس تنتج خيوط القطن عالية الجودة في مدينة العاشر من رمضان، مصر: خيوط مسرحة كومباكت وممشطة بمقاسات متعددة، أكثر من 26,000 مغزل و300 موظف.",
    },
  },
  about: {
    en: {
      title: "About Spintex | Cotton Spinning Factory",
      description:
        "About Spintex: an integrated cotton spinning factory with 26,112 spindles and a 300-person team, supplying weaving mills and apparel makers with quality-checked yarn.",
    },
    ar: {
      title: "من نحن | سبينتكس للغزل والنسيج",
      description:
        "تعرف على سبينتكس: مصنع غزل قطن متكامل بأكثر من 26,112 مغزل وفريق من 300 عامل، يورد خيوطاً عالية الجودة لمصانع النسيج والملابس.",
    },
  },
  product: {
    en: {
      title: "Cotton Yarn Products: Carded Compact & Combed | Spintex",
      description:
        "Spintex cotton yarns: carded compact yarn for strength and durability, and soft, strong combed yarn for premium fabrics. Produced in fine to coarse counts.",
    },
    ar: {
      title: "منتجاتنا: خيوط مسرحة وممشطة | سبينتكس",
      description:
        "خيوط قطن من سبينتكس: خيط مسرح كومباكت للقوة والتحمل، وخيط ممشط ناعم وقوي للأقمشة الفاخرة، بمقاسات من الرفيع إلى السميك.",
    },
  },
  contact: {
    en: {
      title: "Contact Spintex | Cotton Yarn Enquiries",
      description:
        "Contact Spintex for cotton yarn orders and quotes. Call +20 128 620 2418, email info@spin-tex.com, or visit us in 10th of Ramadan City, Egypt.",
    },
    ar: {
      title: "اتصل بنا | سبينتكس",
      description:
        "تواصل مع سبينتكس لطلبات وعروض أسعار خيوط القطن. اتصل على 2418 620 128 20+ أو راسلنا على info@spin-tex.com.",
    },
  },
};

export const pagePath = (page: PageKey, locale: Locale) => `/${page}/${locale}`;

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** Title, description, canonical, hreflang and Open Graph tags for one page. */
export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const { title, description } = COPY[page][locale];
  const path = pagePath(page, locale);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: pagePath(page, "en"),
        ar: pagePath(page, "ar"),
        "x-default": pagePath(page, "en"),
      },
    },
    openGraph: {
      type: "website",
      siteName: COMPANY.name,
      title,
      description,
      url: path,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Spintex cotton spinning factory" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export const pageCopy = (page: PageKey, locale: Locale) => COPY[page][locale];
