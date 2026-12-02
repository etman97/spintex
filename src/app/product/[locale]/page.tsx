"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

export default function Page() {
  const { locale } = useParams();
  const isArabic = locale === "ar";

  return (
    <div className={`flex flex-col relative overflow-x-hidden ${isArabic ? "rtl" : ""}`} dir={isArabic ? "rtl" : "ltr"}>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            alt="background"
            src="/factory.jpg"
            fill
            priority
            className="object-cover scale-110 brightness-50"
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
            <div className="relative bg-black/50 backdrop-blur-xl rounded-[22px] p-8 md:p-16 text-center text-white">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-5xl md:text-7xl font-black mb-6"
              >
                {isArabic ? "منتجاتنا" : "Our Products"}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-2xl font-light text-white max-w-3xl mx-auto leading-relaxed"
              >
                {isArabic
                  ? "نقدم مجموعة واسعة من خيوط القطن عالية الجودة، المصممة لتلبية احتياجات مصانع النسيج وشركات الأقمشة. يتم إنتاج خيوطنا باستخدام تقنيات متقدمة لضمان المتانة والدقة."
                  : "We offer a wide range of high-quality cotton threads, tailored to meet the needs of weaving mills and fabric companies. Our threads are produced using advanced technologies to guarantee durability and precision."}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      {[{
        title: isArabic ? "خيط مسرح" : "Carded Compact Yarn",
        description: isArabic
          ? [
              "الخيط المسرح خيار مثالي لمصانع النسيج وشركات الملابس التي تبحث عن القوة والتحمل.",
              "نستطيع إنتاج خيوط مسرحية بمقاسات مختلفة من الخيوط الرفيعة إلى السميكة."
            ]
          : [
              "Carded yarn is ideal for weaving mills and apparel companies seeking strength and durability.",
              "We can produce carded yarns in a variety of counts from fine to thick threads."
            ],
        images: ["/product1.png","/product2.png"]
      },{
        title: isArabic ? "خيط ممشط" : "Combed Yarn",
        description: isArabic
          ? [
              "الخيط الممشط يُعتبر من أفضل أنواع خيوط القطن المتاحة ويتميز بالنعومة والقوة.",
              "يستخدم في تصنيع الأقمشة الفاخرة لضمان جودة عالية."
            ]
          : [
              "Combed yarn is one of the finest cotton threads available, soft yet strong.",
              "Used for premium fabrics to ensure superior quality."
            ],
        images: ["/product3.png","/product4.png"]
      }].map((product, idx) => (
        <section key={idx} className={`flex flex-col lg:flex-row justify-center gap-12
        pb-40 px-6 md:px-16 ${isArabic ? "lg:flex-row-reverse" : ""}`}>
          
          <div className="flex flex-row gap-5">
            <Image src={product.images[0]} width={300} height={400} alt="product" className="rounded-2xl shadow-lg sm:h-[300px] lg:h-[330px] w-[200px] lg:w-[220px] translate-y-10"/>
            <Image src={product.images[1]} width={300} height={400} alt="product" className="rounded-2xl shadow-lg sm:h-[300px] lg:h-[330px] w-[200px] lg:w-[220px]"/>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`flex flex-col w-full text-start p-2 lg:p-8 lg:w-1/2 bg-white shadow-xl rounded-2xl ${isArabic ? "lg:items-end text-right" : "lg:items-start text-left"}`}
          >
            <h2 className="text-4xl font-bold text-brand-gold mb-4">{product.title}</h2>
            {product.description.map((desc, i) => (
              <p key={i} className="text-lg md:text-xl text-slate-700 py-1">{desc}</p>
            ))}
          </motion.div>
        </section>
      ))}

    </div>
  );
}
