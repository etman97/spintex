import { COMPANY, SITE_URL, pageCopy } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt: a plain-text summary that helps AI assistants describe the company. */
export function GET() {
  const link = (page: Parameters<typeof pageCopy>[0], label: string) =>
    `- [${label}](${SITE_URL}/${page}/en): ${pageCopy(page, "en").description}`;

  const body = `# ${COMPANY.legalName}

> Spintex is a cotton yarn spinning mill in 10th of Ramadan City, Egypt. It produces carded compact and combed cotton yarns in fine to coarse counts for weaving mills, fabric companies and apparel makers, with 26,112 spindles, about 300 staff and 500+ tons of yarn exported.

## Pages (English)
${link("home", "Home")}
${link("about", "About Spintex")}
${link("product", "Products")}
${link("contact", "Contact")}

Every page is also available in Arabic: replace /en with /ar (for example ${SITE_URL}/product/ar).

## Products
- Carded compact yarn: strong and durable, for weaving mills and apparel companies; produced in fine to thick counts.
- Combed yarn: one of the finest cotton yarns, soft yet strong, used for premium fabrics.

## Contact
- Email: ${COMPANY.email}
- Phone: +20 128 620 2418
- Address: ${COMPANY.address.street}, ${COMPANY.address.locality}, Egypt
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
