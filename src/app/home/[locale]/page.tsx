"use client";

import {
  faBoxesStacked,
  faGears,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const locale = params?.locale as string;
  const isArabic = locale === "ar";

  return (
    <div
      className="flex flex-col min-h-screen text-brand-black overflow-hidden"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            src="/videos/back.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-slate-50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="relative p-[2px] rounded-3xl overflow-hidden max-w-4xl mx-auto"
          >
            <motion.div
              animate={{
                background: [
                  "conic-gradient(from 0deg, #A87A44, #E8D5B5, #8A6337, #A87A44)",
                  "conic-gradient(from 360deg, #A87A44, #E8D5B5, #8A6337, #A87A44)",
                ],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 opacity-80"
            />

            <div className="relative bg-black/40 backdrop-blur-xl rounded-[22px] p-8  text-center text-white">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight"
              >
                {isArabic
                  ? "نغزل أجود أنواع القطن إلى خيوط متميزة"
                  : "Spinning the Finest Cotton into Premium Threads"}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-2xl font-light text-slate-200 max-w-2xl mx-auto leading-relaxed"
              >
                {isArabic
                  ? "في مصنعنا، نستخدم أحدث تقنيات الغزل مع القطن عالي الجودة لإنتاج خيوط بمقاسات متنوعة."
                  : "At our factory, we use advanced spinning technologies with high-quality cotton to produce threads in various sizes."}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20 container bg-transparent mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-brand-black mb-6 relative inline-block"
            >
              {isArabic ? "حقائق" : "Facts"}
              <span className="absolute -bottom-2 start-0 w-1/2 h-1 rounded bg-brand-gold"></span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-slate-600 leading-relaxed"
            >
              {isArabic
                ? "نلتزم بأعلى معايير الجودة والكفاءة لتلبية احتياجات عملائنا المتنوعة. تسلط الأرقام التالية الضوء على قدرتنا الإنتاجية."
                : "We uphold the highest standards of quality and efficiency to meet our clients’ diverse needs."}
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: faUserTie,
                val: "+300",
                label: isArabic ? "موظف" : "Employees",
              },
              {
                icon: faGears,
                val: "+26K",
                label: isArabic ? "ماكينة" : "Spindles",
              },
              {
                icon: faBoxesStacked,
                val: "+500T",
                label: isArabic ? "صادرات" : "Exports",
              },
            ].map((stat, i) => (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                viewport={{ once: true }}
                key={i}
                className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 text-center flex flex-col items-center"
              >
                <FontAwesomeIcon
                  icon={stat.icon}
                  className="text-brand-gold text-3xl mb-4"
                />
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-2xl font-bold text-brand-black"
                >
                  {stat.val}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-sm text-slate-500 uppercase tracking-wide"
                >
                  {stat.label}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20">
        <div className="container mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-black mb-6"
          >
            {isArabic ? "شركاؤنا" : "Partners"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-slate-600 text-lg"
          >
            {isArabic
              ? "نفخر بشبكة شركائنا التي تشمل مصانع النسيج وشركات الأقمشة."
              : "We take pride in our network of partners, including weaving mills and fabric companies."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 container mx-auto">
          {[
            {
              src: "/lin.png",
              name: "Nile Linen Group",
              ar: "نايل لاين جروب",
            },
            {
              src: "/printex.png",
              name: "Printex",
              ar: "برنتيكس",
            },
            {
              src: "/qula.png",
              name: "Qualatex",
              ar: "اولابيتكس",
            },
          ].map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center group"
            >
              <div className="relative w-32 h-32 mb-6 p-3 rounded-full border-2 border-dashed border-slate-200 group-hover:border-brand-gold transition-colors">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  className="object-contain p-4 grayscale group-hover:grayscale-0 transition-all"
                />
              </div>

              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-slate-700"
              >
                {isArabic ? partner.ar : partner.name}
              </motion.h3>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
