import type { Metadata } from "next";
import localFont from "next/font/local";
import Footer from "@/components/footer";
import "./globals.css";
import Menu from "@/components/Menu";
import { COMPANY, SITE_URL } from "@/lib/site";

// Self-hosted from the repo (Inter variable, latin subset, OFL — see src/fonts/Inter-LICENSE.txt).
// Loaded locally so builds never depend on reaching Google Fonts.
const inter = localFont({
  src: "../fonts/Inter-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Spintex | Cotton Yarn Spinning Mill in Egypt",
  description:
    "Spintex Company for Spinning and Weaving produces carded compact and combed cotton yarn in 10th of Ramadan City, Egypt.",
  applicationName: COMPANY.name,
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: { type: "website", siteName: COMPANY.name, images: ["/og.jpg"] },
};

// Structured data (schema.org) so search engines and AI assistants can identify the company.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  url: `${SITE_URL}/home/en`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og.jpg`,
  description:
    "Cotton yarn spinning mill in 10th of Ramadan City, Egypt, producing carded compact and combed cotton yarns for weaving mills, fabric companies and apparel makers.",
  email: COMPANY.email,
  telephone: COMPANY.phone,
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 300 },
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.locality,
    addressRegion: COMPANY.address.region,
    addressCountry: COMPANY.address.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: COMPANY.phone,
    email: COMPANY.email,
    availableLanguage: ["English", "Arabic"],
  },
  sameAs: [COMPANY.facebook],
  makesOffer: ["Carded compact cotton yarn", "Combed cotton yarn"].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Product", name, category: "Cotton yarn" },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white font-sans text-brand-black overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        <Menu />
        {children}
        <div className="pt-40">
          <Footer />
        </div>
      </body>
    </html>
  );
}
