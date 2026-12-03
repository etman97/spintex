"use client";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const ERRORS: Record<string, { en: string; ar: string }> = {
  validation: { en: "Please check the form fields.", ar: "يرجى التحقق من بيانات النموذج." },
  file_too_large: { en: "The attachment must be 5 MB or smaller.", ar: "يجب ألا يزيد حجم المرفق عن 5 ميجابايت." },
  file_type: { en: "Attachment must be a PDF, image, Word or Excel file.", ar: "يجب أن يكون المرفق ملف PDF أو صورة أو Word أو Excel." },
  rate_limited: { en: "Too many messages. Please try again later.", ar: "عدد كبير من الرسائل. يرجى المحاولة لاحقًا." },
  default: { en: "Error sending message. Please try again or email info@spin-tex.com.", ar: "حدث خطأ أثناء الإرسال. حاول مرة أخرى أو راسلنا على info@spin-tex.com." },
};

export default function ContactForm({ isArabic }: { isArabic: boolean }) {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);

  const ContactSchema = Yup.object().shape({
    name: Yup.string().required(isArabic ? "الاسم مطلوب" : "Name is required"),
    email: Yup.string()
      .email(isArabic ? "بريد إلكتروني غير صالح" : "Invalid email")
      .required(isArabic ? "البريد الإلكتروني مطلوب" : "Email is required"),
    phone: Yup.string().required(
      isArabic ? "رقم الهاتف مطلوب" : "Phone number is required"
    ),
    message: Yup.string().required(
      isArabic ? "الرسالة مطلوبة" : "Message is required"
    ),
  });

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-6 mt-10 border border-brand-gold"
    >
      <h2 className="text-lg text-brand-gold font-semibold mb-4">
        {isArabic ? "تواصل معنا" : "Contact Us"}
      </h2>

 <Formik
  initialValues={{ name: "", email: "", phone: "", message: "", hp_confirm: "", file: null as File | null }}
  validationSchema={ContactSchema}
  enableReinitialize
  onSubmit={async (values, { resetForm }) => {
    setStatus(null);
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    formData.append("locale", isArabic ? "ar" : "en");

    try {
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        const err = ERRORS[data.error] ?? ERRORS.default;
        setStatus({ ok: false, text: isArabic ? err.ar : err.en });
        return;
      }
      setStatus({
        ok: true,
        text: isArabic ? "تم إرسال الرسالة بنجاح" : "Message sent successfully",
      });
      resetForm();
      setFileInputKey((k) => k + 1); // clear the file input
    } catch {
      setStatus({ ok: false, text: isArabic ? ERRORS.default.ar : ERRORS.default.en });
    }
  }}
>
  {({ setFieldValue, isSubmitting }) => (
    <Form className="relative flex flex-col bg-transparent gap-4 p-6 rounded-3xl overflow-hidden shadow-xl border-transparent"
      style={{
         background: "transparent",
      }}
    >
      {/* Honeypot: hidden from people, bots fill it in and get silently dropped */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Leave this field empty
          <Field name="hp_confirm" tabIndex={-1} autoComplete="new-password" />
        </label>
      </div>

      <div>
        <label className="text-md font-semibold text-brand-gold mb-1 block">
          {isArabic ? "الاسم" : "Name"}
        </label>
        <Field
          name="name"
          placeholder={isArabic ? "اكتب اسمك" : "Your Name"}
          className="w-full border-2 border-brand-gray/40 p-2 rounded focus:border-brand-gold focus:ring-1 focus:ring-brand-gold focus:outline-none"
        />
        <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="text-md font-semibold  text-brand-gold mb-1 block">
            {isArabic ? "البريد الإلكتروني" : "Email"}
          </label>
          <Field
            name="email"
            type="email"
            placeholder={isArabic ? "اكتب بريدك الإلكتروني" : "Your Email"}
            className="w-full border-2 border-brand-gray/40 p-2 rounded focus:border-brand-gold focus:ring-1 focus:ring-brand-gold focus:outline-none"
          />
          <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
        </div>

        <div className="flex-1">
          <label className="text-md font-semibold  text-brand-gold mb-1 block">
            {isArabic ? "رقم الهاتف" : "Phone"}
          </label>
          <Field
            name="phone"
            placeholder={isArabic ? "اكتب رقم هاتفك" : "Phone Number"}
            className="w-full border-2 border-brand-gray/40 p-2 rounded focus:border-brand-gold focus:ring-1 focus:ring-brand-gold focus:outline-none"
          />
          <ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
        </div>
      </div>

      <div>
        <label className="text-md font-semibold  text-brand-gold mb-1 block">
          {isArabic ? "الرسالة" : "Message"}
        </label>
        <Field
          as="textarea"
          name="message"
          placeholder={isArabic ? "اكتب رسالتك" : "Your Message"}
          className="w-full border-2 border-brand-gray/40 p-2 rounded h-20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold focus:outline-none"
        />
        <ErrorMessage name="message" component="div" className="text-red-500 text-sm" />
      </div>

      <div>
        <label className="text-md font-semibold  text-brand-gold mb-1 block">
          {isArabic ? "مرفق" : "Attachment"}
        </label>
        <input
          key={fileInputKey}
          type="file"
          name="file"
          accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"
          onChange={(event) =>
            setFieldValue("file", event.currentTarget.files?.[0] || null)
          }
          className="w-full text-sm border-2 border-brand-gray/40 p-2 rounded focus:border-brand-gold focus:ring-1 focus:ring-brand-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-brand-gold text-white py-2 rounded hover:bg-brand-gold-dark transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting
          ? isArabic
            ? "جاري الإرسال..."
            : "Sending..."
          : isArabic
          ? "إرسال"
          : "Send Message"}
      </button>

      {status && (
        <p role="status" className={`mt-2 ${status.ok ? "text-green-600" : "text-red-600"}`}>
          {status.text}
        </p>
      )}
    </Form>
  )}
</Formik>

    </div>
  );
}
