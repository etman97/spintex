"use client";


import { useParams } from "next/navigation";
import ContactForm from "@/components/MailInput";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF , FaLinkedin } from "react-icons/fa";

export default function Page() {
  const { locale } = useParams();
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="flex flex-col relative overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative w-screen h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/factory.jpg"
          alt="background"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-black/50"></div>
{/* ---------------------------------------- */}
      {/* Social Icons */}
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute left-12 bottom-20 flex flex-col gap-4 z-50 text-white"
      >
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram size={30} className="hover:text-brand-gold transition-colors" />
        </a>
    <a href="https://www.facebook.com/profile.php?id=100069840334709"
     target="_blank" rel="noopener noreferrer">
  <FaFacebookF size={30} className="hover:text-brand-gold transition-colors" />
</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={30} className="hover:text-brand-gold transition-colors" />
        </a>
      </motion.div>


{/* text */}
        <div className="relative z-10 text-center px-6 md:px-20">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white mb-6"
          >
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-2xl text-white max-w-3xl mx-auto leading-relaxed"
          >
            {isArabic
              ? "نحن هنا لاستقبال رسائلكم واستفساراتكم، ويسعدنا دائمًا مساعدتكم."
              : "We are here to receive your messages and inquiries, and we’re always happy to assist you."}
          </motion.p>
        </div>
      </section>



      {/* Map + Form Section */}
      <section className="flex flex-col md:flex-row justify-center items-start gap-8 py-16 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`flex flex-col gap-4 w-full md:w-1/2 bg-white shadow-xl rounded-2xl p-6 ${isArabic ? "text-right" : "text-left"}`}
        >
          <h2 className="text-3xl font-bold text-brand-gold mb-4">
            {isArabic ? "موقعنا على الخريطة" : "Our Location"}
          </h2>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110323.26487490295!2d31.602604331887164!3d30.21990415318931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1457f955de22cf0d%3A0x1b56c348734cbdd7!2sSpintex%20Company%20for%20Spinning%20and%20Weaving%20and%20ready-made%20clothes!5e0!3m2!1sen!2seg!4v1761159828127!5m2!1sen!2seg"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`w-full md:w-1/2 bg-white shadow-xl rounded-2xl p-6`}
        >
          <ContactForm key={String(locale)} isArabic={isArabic} />
        </motion.div>
      </section>
    </div>
  );
}
