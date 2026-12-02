import { notFound } from "next/navigation";
import { LOCALES, isLocale, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

// Only /product/en and /product/ar exist; both are pre-rendered at build time.
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata("product", locale) : {};
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <div lang={locale}>{children}</div>;
}
