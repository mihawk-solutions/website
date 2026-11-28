import type { OwnerContent } from "../types";

/**
 * EVERYTHING THE OWNER STILL NEEDS TO FILL IN LIVES IN THIS FILE.
 *
 * Values wrapped in [square brackets] are placeholders and are rendered as such on the page.
 * - contact.*: shown in the Contact section. `phone` is EMPTY for now, so the phone line and the
 *   WhatsApp button are not shown. Fill it in later (e.g. "+20 100 000 0000") to bring both back;
 *   the same number builds the wa.me link.
 * - paymentTerms: the answer to "How do payments work?" in the FAQ.
 * - productScreenshots: path under /public (e.g. "/products/dental.png") per product, or null to
 *   keep the "[ screenshot ]" placeholder.
 * - caseStudies: the three Selected Work cards. Set `imageSrc` to a /public path to show an image.
 *
 * Language: `contact` (email, phone) and `productScreenshots` are the same for every language.
 * Text the visitor reads (address, working hours, payment terms, case studies) is written once
 * per language under `localized.en` and `localized.ar`; keep both in sync.
 */
export const OWNER_CONTENT: OwnerContent = {
  contact: {
    email: "info@mihawksolutions.com",
    phone: "",
  },
  productScreenshots: {
    dental: null,
    inventory: null,
  },
  localized: {
    en: {
      address: "Gleem, Alexandria, Egypt",
      workingHours: "Every day except Friday, 9:00 AM – 7:00 PM",
      paymentTerms:
        "For custom applications, we start with an upfront payment toward the agreed total. You then choose how to pay the rest: the full balance at launch and delivery, or in installments. With installments, we launch your app as soon as it is ready, and the source code is handed over after the final installment.",
      caseStudies: [
        {
          id: "case-1",
          clientType: "[CLIENT TYPE]",
          year: "[YEAR]",
          name: "[Project name]",
          summary: "[Challenge in one line.] [What we built and the result.]",
          imageSrc: null,
          tone: "navy",
        },
        {
          id: "case-2",
          clientType: "[CLIENT TYPE]",
          year: "[YEAR]",
          name: "[Project name]",
          summary: "[Challenge in one line.] [What we built and the result.]",
          imageSrc: null,
          tone: "gold",
        },
        {
          id: "case-3",
          clientType: "[CLIENT TYPE]",
          year: "[YEAR]",
          name: "[Project name]",
          summary: "[Challenge in one line.] [What we built and the result.]",
          imageSrc: null,
          tone: "navy-soft",
        },
      ],
    },
    ar: {
      address: "جليم، الإسكندرية، مصر",
      workingHours: "كل يوم ما عدا الجمعة، من 9:00 صباحًا حتى 7:00 مساءً",
      paymentTerms:
        "في التطبيقات المخصّصة، نبدأ بدفعة مقدّمة من إجمالي المبلغ المتفق عليه. ثم تختار طريقة سداد الباقي: دفع الرصيد كاملًا عند الإطلاق والتسليم، أو على أقساط. وفي حالة الأقساط، نُطلق تطبيقك فور اكتماله، وتُسلَّم الشيفرة المصدرية بعد دفع القسط الأخير.",
      caseStudies: [
        {
          id: "case-1",
          clientType: "[نوع العميل]",
          year: "[السنة]",
          name: "[اسم المشروع]",
          summary: "[التحدي في سطر واحد.] [ما الذي بنيناه والنتيجة.]",
          imageSrc: null,
          tone: "navy",
        },
        {
          id: "case-2",
          clientType: "[نوع العميل]",
          year: "[السنة]",
          name: "[اسم المشروع]",
          summary: "[التحدي في سطر واحد.] [ما الذي بنيناه والنتيجة.]",
          imageSrc: null,
          tone: "gold",
        },
        {
          id: "case-3",
          clientType: "[نوع العميل]",
          year: "[السنة]",
          name: "[اسم المشروع]",
          summary: "[التحدي في سطر واحد.] [ما الذي بنيناه والنتيجة.]",
          imageSrc: null,
          tone: "navy-soft",
        },
      ],
    },
  },
};
