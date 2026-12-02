import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import {
  faEnvelope,
  faLocationDot,
  faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const socialIconClass =
  "text-white w-6 h-6 transition-transform duration-300 hover:scale-125 hover:text-brand-black";

export default function Footer() {
  return (
    <div className="relative bg-brand-gold pb-10">
      <div className="absolute -top-40 -left-10 w-[min(593px,90vw)] h-[377px] bg-brand-gold rounded-t-full"></div>
      <footer className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10 px-6 md:px-10 pb-4">
        <div className="text-white pt-16 pb-6 flex flex-col items-center md:items-start justify-center gap-8">
          {/* Contact links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <a href="tel:+201286202418" className="flex items-center gap-4 hover:text-brand-black transition-colors">
              <FontAwesomeIcon icon={faPhoneVolume} className="w-6 h-6" />
              <span dir="ltr">+20 128 620 2418</span>
            </a>
            <a href="mailto:info@spin-tex.com" className="flex items-center gap-4 hover:text-brand-black transition-colors">
              <FontAwesomeIcon icon={faEnvelope} className="w-6 h-6" />
              <span>info@spin-tex.com</span>
            </a>
          </div>
          {/* Location */}
          <div className="flex items-center gap-3 max-w-xl">
            <FontAwesomeIcon icon={faLocationDot} className="w-6 h-6 shrink-0" />
            <p>10th of Ramadan, Industrial Gatherings City – Plot No. 1P01 &amp; N3 – Formerly Zizinia</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="https://www.facebook.com/profile.php?id=100069840334709"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook className={socialIconClass} />
          </Link>
          {/* TODO: replace with the Spintex Instagram profile URL */}
          <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram className={socialIconClass} />
          </Link>
          {/* TODO: replace with the Spintex LinkedIn page URL */}
          <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin className={socialIconClass} />
          </Link>
        </div>
      </footer>
      <p className="relative z-10 text-center text-white text-sm pt-5">
        Copyright 2024 Spintex Company. All Rights Reserved.
      </p>
    </div>
  );
}
