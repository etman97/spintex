import type { Metadata } from "next";
import Footer from "@/components/footer";
import "./globals.css";
import Menu from "@/components/Menu";

export const metadata: Metadata = {
  title: "Spintex",
  description: "Spintex Company for Spinning and Weaving",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap"
        />
      </head>
      <body className="bg-white font-sans text-brand-black overflow-x-clip">
        <Menu />
        {children}
        <div className="pt-40">
          <Footer />
        </div>
      </body>
    </html>
  );
}
