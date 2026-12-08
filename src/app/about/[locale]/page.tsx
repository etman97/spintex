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
            src="/hero-about.png"
            fill
            priority
            sizes="100vw"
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
                  ? "نحن مصنع رائد في إنتاج خيوط القطن عالية الجودة، نلتزم بأعلى المعايير الصناعية من خلال تقنيات غزل متقدمة وفريق عمل ماهر، مما يرسخ مكانتنا كشريك موثوق لمصانع النسيج وشركات الأقمشة."
                  : "We are a leading manufacturer of high-quality cotton threads, dedicated to upholding the highest industry standards through advanced spinning technologies and a skilled team, positioning ourselves as a trusted partner for weaving mills and fabric companies."}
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
                ? "مهمتنا هي تقديم خيوط قطن فائقة الجودة باستخدام تقنيات غزل متقدمة، مما يضمن جودة متسقة تلبي احتياجات عملائنا المتنوعة. نحن ندعم الصناعة المحلية من خلال تحسين عمليات الإنتاج، بينما نعمل على توسيع نطاق صادراتنا."
                : "Our mission is to provide superior cotton threads using advanced spinning technologies, ensuring consistent quality that meets the diverse needs of our clients. We support the local industry by optimizing production processes while expanding our export reach.",
            },
            {
              title: isArabic ? "الرؤية" : "Vision",
              text: isArabic
                ? "رؤيتنا هي أن نصبح المورد الرائد لخيوط القطن عالية الجودة لصناعات النسيج والملابس، ملتزمين بالابتكار والاستدامة وتعزيز تنافسية المنتجات المصرية في الأسواق العالمية."
                : "Our vision is to become a leading supplier of high-quality cotton threads for the textile and apparel industries, dedicated to innovation, sustainability, and enhancing the competitiveness of Egyptian products in global markets.",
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
          <div className="flex items-end gap-4">
            <Image
              src="/about1.png"
              width={300}
              height={300}
              alt={isArabic ? "بكرات خيوط القطن في مصنع سبينتكس" : "Cotton yarn bobbins at the Spintex factory"}
              className="w-[32%] rounded-3xl shadow-xl"
            />
            <Image
              src="/about2.png"
              width={636}
              height={320}
              alt={isArabic ? "خط إنتاج الغزل في مصنع سبينتكس" : "Spinning production line at the Spintex factory"}
              className="w-[68%] rounded-3xl shadow-xl"
            />
          </div>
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
              ? <>يتميز خط الإنتاج لدينا بالتكامل الكامل والدقة العالية، حيث يتم تحويل القطن الخام إلى خيوط عالية الجودة باستخدام أكثر من <strong>26,112 ماكينة غزل</strong>.</>
              : <>Our production line is characterized by full integration and precision, where raw cotton is transformed into high-quality threads using over <strong>26,112 spindles.</strong></>}
          </p>
          <p className="text-lg md:text-xl text-slate-700">
            {isArabic
              ? <>يتضمن خط الإنتاج عدة مراحل، بدءًا من معالجة القطن الخام وصولاً إلى إنتاج <strong>الخيوط بمقاسات مختلفة</strong>، من الخيوط الرفيعة (مقاس 40) إلى الخيوط السميكة (مقاسات 8، 10، و12)، مما يلبي احتياجات عملائنا المتنوعة في مصانع النسيج وشركات الملابس.</>
              : <>The line features multiple stages, starting from raw cotton processing to the production of threads in <strong>various counts</strong>, from fine threads (count 40) to thicker threads (counts 8, 10, and 12), catering to the diverse needs of our clients in weaving mills and apparel companies.</>}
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
                ? <>يتم تشغيل خط الإنتاج بواسطة فريق مكون من 300 عامل موزعين على <strong>4 فترات</strong>، مما يضمن استمرارية سير العمل وكفاءة عالية في كل مرحلة.</>
                : <>Our production line is operated by a dedicated team of 300 workers, distributed across <strong>4 shifts,</strong> ensuring continuous workflow and optimal efficiency at every stage.</>}
            </p>
            <p className="text-lg md:text-xl text-slate-700">
              {isArabic
                ? <>يضمن فريق مراقبة الجودة موثوقية المنتج، من خلال المراقبة في كل وردية <strong>وفريق مراجعة نهائي</strong> لضمان الدقة قبل التسليم المحلي والتصدير.</>
                : <>Our quality control team ensures product reliability, with monitoring during each shift and a <strong>final review team</strong> to guarantee accuracy before local delivery and export.</>}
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
            <div className="flex items-end gap-4">
              <Image
                src="/about3.png"
                width={636}
                height={320}
                alt={isArabic ? "فحص جودة خيوط القطن" : "Cotton yarn quality inspection"}
                className="w-[68%] rounded-3xl shadow-xl"
              />
              <Image
                src="/about4.png"
                width={300}
                height={300}
                alt={isArabic ? "خيوط قطن جاهزة للتسليم" : "Cotton yarn ready for delivery"}
                className="w-[32%] rounded-3xl shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold text-center text-brand-black mb-12">
          {isArabic ? "الشهادات" : "Certificates"}
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`flex flex-col md:flex-row items-center gap-10 max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-10 ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          <Image
            src="/certi.png"
            width={283}
            height={400}
            alt={isArabic ? "شهادة OSS Middle East ISO 9001" : "OSS Middle East ISO 9001 certificate"}
            className="rounded-xl shadow-lg w-[220px] md:w-[283px] h-auto"
          />
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-brand-gold mb-6">OSS Middle East ISO 9001</h3>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
              {isArabic ? (
                <>
                  حصل مصنعنا على شهادة OSS Middle East ISO 9001 <strong>لأنظمة إدارة الجودة،</strong>{" "}
                  تأكيداً لالتزامنا بأعلى معايير الجودة في إنتاج خيوط القطن وتلبية احتياجات عملائنا بدقة واحترافية.
                </>
              ) : (
                <>
                  Our factory has received the OSS Middle East ISO 9001 certification for{" "}
                  <strong>Quality Management Systems,</strong> reaffirming our commitment to the highest standards of
                  quality in cotton thread production and our dedication to meeting our clients’ needs with precision
                  and professionalism.
                </>
              )}
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
