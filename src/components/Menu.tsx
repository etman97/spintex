"use client";

import { usePathname, useRouter } from "next/navigation";
import { faBars, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Menu() {
  const [toggle, setToggle] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];
  const isArabic = lastSegment === "ar";

  const handleLocaleToggle = () => {
    const newSegments = [...segments];
    if (isArabic) newSegments[newSegments.length - 1] = "en";
    else if (lastSegment === "en") newSegments[newSegments.length - 1] = "ar";
    else newSegments.push("ar");
    router.push("/" + newSegments.join("/"));
  };

  const menuItems = [
    { path: "/home", labelEn: "Home", labelAr: "الرئيسية" },
    { path: "/about", labelEn: "About", labelAr: "من نحن" },
    { path: "/product", labelEn: "Products", labelAr: "المنتجات" },
    { path: "/contact", labelEn: "Contact", labelAr: "اتصل بنا" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* NAVBAR */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-black/40 backdrop-blur-xl border border-brand-gold/40 shadow-lg px-6 py-3">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Spintex logo" width={42} height={42} />
            <span className="text-white font-semibold tracking-wide text-sm md:text-base">
              SPINTEX
            </span>
          </div>

          {/* DESKTOP MENU */}
          <nav
            className={`hidden md:flex items-center gap-8 text-white ${
              isArabic ? "flex-row-reverse" : ""
            }`}
          >
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={`${item.path}/${isArabic ? "ar" : "en"}`}
                className={`group relative text-sm font-bold tracking-wide transition-colors duration-300 ${pathname.startsWith(item.path) ? "text-brand-gold" : "text-white hover:text-brand-gold"}`}
              >
                {isArabic ? item.labelAr : item.labelEn}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-gold transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* LANGUAGE BUTTON */}
          <button
            onClick={handleLocaleToggle}
            className="hidden md:block rounded-xl bg-brand-gold px-4 py-2 text-sm font-semibold text-white hover:bg-brand-gold-dark transition"
          >
            {isArabic ? "English" : "العربية"}
          </button>

          {/* MOBILE ICON */}
          <div className="md:hidden text-white">
            <button
              onClick={() => setToggle(!toggle)}
              className="p-2 rounded-lg bg-white/20 backdrop-blur"
            >
              <FontAwesomeIcon
                icon={toggle ? faX : faBars}
                className="w-5 h-5"
              />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {toggle && (
        <div className="md:hidden fixed top-[90px] left-0 w-full px-6 z-50">
          <div className="rounded-2xl bg-white/80 backdrop-blur-xl shadow-xl py-6 flex flex-col items-center gap-5">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={`${item.path}/${isArabic ? "ar" : "en"}`}
                onClick={() => setToggle(false)}
                className={`font-medium text-lg ${pathname.startsWith(item.path) ? "text-brand-gold" : "text-brand-black hover:text-brand-gold"}`}
              >
                {isArabic ? item.labelAr : item.labelEn}
              </Link>
            ))}

            <button
              onClick={() => {
                handleLocaleToggle();
                setToggle(false);
              }}
              className="mt-2 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-white px-6 py-2 text-sm font-semibold"
            >
              {isArabic ? "English" : "العربية"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
