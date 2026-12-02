"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

export default function Page() {
  const { locale } = useParams();
  const isArabic = locale === "ar";

  return (
    <div
      className={`flex flex-col relative overflow-x-hidden ${
        isArabic ? "rtl" : ""
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <section className="relative h-[90vh] flex items-center justify-center
      overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            alt=""
            src="/about3.png"
            fill
            priority
            className="object-cover scale-110 brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30  to-white"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={false}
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
            <div className="relative bg-black/50 backdrop-blur-xl rounded-[22px] p-8 md:p-16 text-center text-white">
              <motion.h1
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-5xl md:text-7xl font-black mb-6"
              >
                {isArabic ? "من نحن" : "About Us"}
              </motion.h1>

              <motion.p
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-2xl font-light text-slate-200 max-w-3xl mx-auto leading-relaxed"
              >
                {isArabic
                  ? "نحن مصنع رائد في إنتاج خيوط القطن عالية الجودة، نلتزم بأعلى المعايير الصناعية من خلال تقنيات غزل متقدمة وفريق عمل ماهر."
                  : "We are a leading factory in producing high-quality cotton threads, committed to the highest industrial standards through advanced spinning technologies and a skilled workforce."}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20 container mx-auto">
        <div
          className={`flex flex-col md:flex-row justify-between gap-12 ${
            isArabic ? "md:flex-row-reverse" : ""
          }`}
        >
          {[
            {
              title: isArabic ? "المهمة" : "Mission",
              text: isArabic
                ? "مهمتنا هي تقديم خيوط قطنية عالية الجودة باستخدام أحدث تقنيات الغزل وضمان جودة متسقة تلبي احتياجات عملائنا."
                : "Our mission is to provide superior cotton threads using advanced spinning technologies while ensuring consistent quality.",
            },
            {
              title: isArabic ? "الرؤية" : "Vision",
              text: isArabic
                ? "رؤيتنا أن نصبح المورد الرائد للخيوط القطنية عالية الجودة لصناعات النسيج والملابس."
                : "Our vision is to become a leading supplier of high-quality cotton threads for textile and apparel industries.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              className={`flex-1 border-s-4 border-brand-gold bg-white shadow-xl rounded-2xl px-6 py-6 ${
                isArabic
                  ? " text-right"
                  : "text-left"
              }`}
            >
              <h2 className="text-3xl font-bold text-brand-gold mb-4">
                {item.title}
              </h2>
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        className={`flex flex-col md:flex-row items-center gap-10 py-20 px-6 md:px-20 ${
          isArabic ? "md:flex-row-reverse" : ""
        }`}
      >
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <Image
            src="/about2.png"
            width={700}
            height={400}
            alt={isArabic ? "خط إنتاج الغزل في مصنع سبينتكس" : "Spinning production line at the Spintex factory"}
            className="rounded-3xl shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
          viewport={{ once: true }}
          className={`flex-1 bg-white shadow-xl rounded-2xl px-6 py-6
             ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          <h2 className="text-4xl font-bold text-brand-gold mb-6">
            {isArabic ? "خط الإنتاج" : "Production Line"}
          </h2>
          <p className="text-lg md:text-xl text-slate-700 mb-4">
            {isArabic
              ? "يتميز خط الإنتاج بالتكامل الكامل والدقة باستخدام أكثر من 26,112 مغزل."
              : "Our production line is fully integrated and precise, utilizing over 26,112 spindles."}
          </p>
          <p className="text-lg md:text-xl text-slate-700">
            {isArabic
              ? "ننتج خيوط بمقاسات مختلفة لتلبية احتياجات عملائنا المتنوعة."
              : "We produce threads in various counts to meet the diverse needs of our clients."}
          </p>
        </motion.div>
      </section>

      <section className="py-20 bg-transparent px-6 md:px-20">
        <div
          className={`flex flex-col md:flex-row items-center gap-10 ${
            isArabic ? "md:flex-row-reverse" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
          className={`flex-1 bg-white shadow-xl rounded-2xl px-6 py-6 ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <h2 className="text-4xl font-bold text-brand-gold mb-6">
              {isArabic ? "جودة الإنتاج" : "Production Quality"}
            </h2>
            <p className="text-lg md:text-xl text-slate-700 mb-4">
              {isArabic
                ? "يعمل خط الإنتاج بواسطة فريق مكون من 300 عامل لضمان الكفاءة المثلى."
                : "Our production line is operated by a team of 300 workers ensuring optimal efficiency."}
            </p>
            <p className="text-lg md:text-xl text-slate-700">
              {isArabic
                ? "يتم ضمان الجودة من خلال المتابعة الدقيقة والمراجعة النهائية قبل التسليم."
                : "Quality is ensured through continuous monitoring and final review before delivery."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
              whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <Image
              src="/about3.png"
              width={700}
              height={400}
              alt={isArabic ? "فحص جودة خيوط القطن" : "Cotton yarn quality inspection"}
              className="rounded-3xl shadow-xl"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
