export const SITE_URL = "https://www.harshavedic.in";

/** Use this exact URL in Google Business Profile → Website (tracks GBP visits in GA4). */
export const GBP_WEBSITE_URL =
  "https://www.harshavedic.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp";

export const SITE_NAME = "Harsha Vedic";
export const SITE_TAGLINE =
  "Ayurvedic Clinic in Medavakkam, Chennai";

/** Keep ≤70 chars so search engines do not truncate the SERP title. */
export const DEFAULT_TITLE =
  "Harsha Vedic | Ayurvedic Clinic in Medavakkam, Chennai";

export const SURROUNDING_AREAS = [
  "Tambaram",
  "Pallikaranai",
  "Velachery",
  "Perumbakkam",
] as const;

export const LOCAL_AREAS =
  "Medavakkam, Tambaram, Pallikaranai, Velachery, and Perumbakkam";

/** Keep ≤155 chars so search engines do not truncate the SERP snippet. */
export const DEFAULT_DESCRIPTION =
  "Ayurvedic clinic in Medavakkam by Dr. Harsita Devi J.K. Kerala Panchakarma, joint pain care, women's health & Ayurvedic massage. Book in-person or online.";

/** Shown on health articles and treatment pages. Keep in sync with prerender-seo.mjs (it reads this line). */
export const MEDICAL_DISCLAIMER =
  "This page is general information, not medical advice. Ayurvedic treatment suits some people and not others. Speak with a qualified physician before starting any programme, especially if you are pregnant, have a chronic condition, or take medication.";

export const SEO_KEYWORDS =
  "Ayurvedic clinic in Medavakkam, Ayurveda doctor in Medavakkam, Panchakarma centre in Medavakkam, Kerala Ayurveda treatment Chennai, Shirodhara treatment Medavakkam, Ayurvedic massage Medavakkam, Ayurvedic treatment for joint pain, PCOS Ayurveda treatment Chennai, Harsha Vedic";

/** Target local search themes — distribute naturally across pages, not in Business Profile description. */
export const LOCAL_SEO_KEYWORDS = {
  core: [
    "Ayurvedic clinic in Medavakkam",
    "Ayurveda doctor in Medavakkam",
    "Ayurveda clinic Medavakkam",
    "Ayurveda treatment Medavakkam",
    "Panchakarma centre in Medavakkam",
    "Ayurvedic consultation Medavakkam",
  ],
  therapy: [
    "Abhyanga Medavakkam",
    "Shirodhara treatment Medavakkam",
    "Ayurvedic massage Medavakkam",
    "Kerala Ayurveda treatment Chennai",
    "Panchakarma therapy Chennai",
    "Ayurvedic wellness centre Medavakkam",
  ],
  conditions: [
    "PCOS Ayurveda treatment Chennai",
    "Ayurvedic treatment for joint pain",
    "PCOD Ayurveda Medavakkam",
    "Ayurvedic weight management Chennai",
    "Ayurvedic skin and hair care",
    "women's wellness Ayurveda",
  ],
} as const;

export const BUSINESS = {
  name: SITE_NAME,
  doctor: "Dr. Harsita Devi J.K.",
  email: "harshavedic@gmail.com",
  phone: "+91-7904094949",
  phoneTel: "tel:+917904094949",
  whatsapp: "https://wa.me/917904094949",
  address: {
    street: "Plot no 4, shop no 7, 1st floor, Velachery main road, Medavakkam",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600100",
    country: "IN",
  },
  geo: {
    latitude: 12.9193,
    longitude: 80.1873,
  },
  hours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:30",
    },
  ] as const,
  /** Sunday is not fixed hours — by prior appointment only (not in schema opens/closes). */
  sundayHoursNote: "Based on prior appointments",
  social: {
    instagram: "https://www.instagram.com/harsha_vedic",
    youtube: "https://www.youtube.com/@HarshaVedic",
    facebook: "https://www.facebook.com/profile.php?id=61592083238127",
    linkedin: "https://www.linkedin.com/in/dr-harsita-kamlesh-335a4b238/",
  },
  /** Local directory / citation profiles (keep NAP matching Google). */
  citations: {
    justdial:
      "https://wap.justdial.com/el?source=77&user_type=&docid=044PXX44.XX44.260827150245.N7K8&theme=light",
    practo:
      "https://www.practo.com/chennai/clinic/harsha-vedic-ayurveda-clinic-and-wellness-center-medavakkam",
  },
} as const;

/** Physician credentials shown on /doctor, About, and Physician schema. */
export const DOCTOR_CREDENTIALS = {
  degrees: [
    {
      name: "BAMS",
      fullName: "Bachelor of Ayurvedic Medicine and Surgery",
      note: "CCIM-recognised undergraduate Ayurveda degree",
    },
    {
      name: "DNHE",
      fullName: "Diploma in Nutrition and Health Education",
    },
  ],
  college:
    "Government Ayurveda Medical College and Hospital, Kottar, Nagercoil",
  years: "2016–2021",
  registrationBody: "Tamil Nadu Board of Indian Medicine",
  registrationNumber: "2531/A",
} as const;

export const FORMATTED_ADDRESS = `${BUSINESS.address.street}, ${BUSINESS.address.city} - ${BUSINESS.address.postalCode}`;

/** Stable Google Business listing (CID from GBP). Prefer this over short share links. */
export const GOOGLE_MAPS_LISTING_URL =
  "https://www.google.com/maps?cid=1998399371317239064";

export const GOOGLE_MAPS_SHARE_URL = "https://share.google/1zzcS0B9ybZy1YMn1";

export const GOOGLE_REVIEW_URL =
  "https://g.page/r/CRhduuajvbsbEBE/review";

export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.851904383731!2d80.1872607763563!3d12.917238387393244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d1df7440411%3A0x1bbbbda3e6ba5d18!2sHarsha%20Vedic%20Ayurveda%20Clinic%20%26%20Wellness%20Center!5e0!3m2!1sen!2sin!4v1787947168322!5m2!1sen!2sin";

export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}`;

export const SERVICES = [
  {
    name: "Kerala Panchakarma & Detox Therapy",
    description:
      "Authentic Kerala Panchakarma detox therapy for deep cleansing, toxin elimination, and natural healing",
    url: "/panchakarma",
  },
  {
    name: "Pain Management",
    description:
      "Ayurvedic joint pain care for knee pain, arthritis, and stiffness at our clinic in Medavakkam, Chennai",
    url: "/knee-pain-treatment",
  },
  {
    name: "Migraine Ayurvedic Treatment",
    description:
      "Ayurvedic consultation and therapies for chronic migraines and headaches",
    url: "/migraine-treatment",
  },
  {
    name: "Women's Health",
    description:
      "Women's wellness Ayurveda for PCOS, PCOD, and hormonal health with an Ayurveda physician in Medavakkam",
    url: "/pcos-treatment",
  },
  {
    name: "Weight Loss Ayurveda",
    description:
      "Ayurvedic weight management through diet, lifestyle guidance, and selected therapies in Chennai",
    url: "/weight-loss",
  },
  {
    name: "Ayurvedic Skin Care",
    description:
      "Ayurvedic skin and hair care for acne, eczema, pigmentation, hair fall, and rejuvenation",
    url: "/skin-care",
  },
  {
    name: "Back Pain Ayurvedic Treatment",
    description:
      "Natural Ayurvedic back pain treatment for sciatica, lumbar pain, and cervical spondylosis at our clinic in Medavakkam, Chennai",
    url: "/back-pain-treatment",
  },
  {
    name: "Ayurvedic Diabetes Treatment",
    description:
      "Ayurvedic consultation, diet guidance, and herbal support for people with diabetes",
    url: "/diabetes-treatment",
  },
  {
    name: "Ayurvedic Fatty Liver Treatment",
    description:
      "Natural Ayurvedic fatty liver treatment with liver detox, herbal medicine, and diet management",
    url: "/fatty-liver-treatment",
  },
  {
    name: "Herbal Treatments",
    description:
      "Custom herbal formulations prepared according to your specific health needs",
  },
  {
    name: "Therapeutic Massages",
    description:
      "Ayurvedic massage in Medavakkam — Abhyanga, Shirodhara, and traditional therapeutic bodywork",
    url: "/ayurvedic-massage",
  },
  {
    name: "Shirodhara Treatment",
    description:
      "Shirodhara treatment in Medavakkam — warm oil therapy for stress, migraine support, and nervous-system care",
    url: "/shirodhara",
  },
  {
    name: "Stress Relief",
    description:
      "Ayurvedic therapies for stress relief, anxiety, and emotional balance through natural healing",
    url: "/shirodhara",
  },
  {
    name: "Ayurvedic Consultation",
    description:
      "Book an Ayurvedic consultation with an Ayurveda doctor in Medavakkam — in-person at our wellness centre or online",
    url: "/doctor",
  },
  {
    name: "Wellness Programs",
    description:
      "Personalised multi-day Ayurvedic wellness programmes — weekend rejuvenation, 7-day reset, women's wellness, and lifestyle management in Medavakkam, Chennai",
    url: "/wellness-programs",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is Ayurveda and how can it help me?",
    answer:
      "Ayurveda is a 5,000-year-old holistic healing system from India that treats the root cause of illness rather than symptoms. At Harsha Vedic, our Ayurvedic clinic in Medavakkam, Chennai, Dr. Harsita Devi J.K. uses personalized natural healing treatments based on your unique body constitution (Prakriti) to restore balance and promote long-term wellness.",
  },
  {
    question: "How do I book an Ayurvedic consultation?",
    answer:
      "You can request an Ayurvedic consultation on this website, call +91-7904094949, or message on WhatsApp. Dr. Harsita Devi J.K. offers video consultations and in-person visits at the Medavakkam clinic.",
  },
  {
    question: "What is the Ayurveda symptom tracker?",
    answer:
      "Our free online Ayurveda symptom tracker lets you describe symptoms in a guided chat. The summary is reviewed by Dr. Harsita Devi J.K. at our Medavakkam clinic, and our team contacts you about next steps. Start at https://www.harshavedic.in/symptom-tracker — it does not replace a consultation or emergency care.",
  },
  {
    question: "What is a Prakriti assessment?",
    answer:
      "Prakriti is your unique Ayurvedic body constitution determined by the balance of three doshas: Vata, Pitta, and Kapha. Our Prakriti assessment helps identify your constitution and current imbalances, enabling Dr. Harsita Devi J.K. to create a tailored treatment and diet plan.",
  },
  {
    question: "What conditions does Harsha Vedic treat?",
    answer:
      "We treat a wide range of conditions including chronic migraines, digestive disorders, arthritis, diabetes, stress, anxiety, skin and hair issues, PCOS, and lifestyle-related imbalances. Our Ayurveda treatment in Medavakkam includes Kerala Panchakarma, Ayurvedic joint pain care, women's wellness, Abhyanga and Shirodhara therapies, herbal medicine, and personalized diet management.",
  },
  {
    question: "Where is Harsha Vedic clinic located?",
    answer: `Harsha Vedic is located at Plot no 4, shop no 7, 1st floor, Velachery main road, Medavakkam, Chennai – 600100. We serve patients from ${LOCAL_AREAS}, and across Chennai. We are open Mon–Sat 10:00 AM – 8:30 PM; Sunday visits are based on prior appointments. Online consultations are available for patients across India.`,
  },
  {
    question: "Are Ayurvedic treatments safe?",
    answer:
      "When prescribed by an Ayurvedic physician such as Dr. Harsita Devi J.K., treatments use herbs and therapies selected for your constitution. Each plan is set after a consultation.",
  },
] as const;
