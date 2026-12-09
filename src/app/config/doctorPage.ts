import {
  BUSINESS,
  FORMATTED_ADDRESS,
  LOCAL_AREAS,
  SITE_NAME,
  SITE_URL,
} from "./seo";

export const DOCTOR_PAGE_PATH = "/doctor";

export const DOCTOR_PAGE = {
  path: DOCTOR_PAGE_PATH,
  title: `Ayurveda Doctor in Medavakkam | ${SITE_NAME}`,
  metaDescription: `Ayurveda doctor in Medavakkam — Dr. Harsita Devi J.K. at Harsha Vedic. Kerala Panchakarma, joint pain, PCOS & online consultation. Book today.`,
  keywords: `Ayurveda doctor in Medavakkam, Ayurvedic doctor Medavakkam, Ayurvedic physician Chennai, Dr. Harsita Devi J.K., Ayurvedic clinic in Medavakkam, Ayurvedic consultation Medavakkam`,
  h1: "Ayurveda Doctor in Medavakkam, Chennai",
  subtitle: `${BUSINESS.doctor} — Ayurveda physician at ${SITE_NAME}, offering in-person and online consultation`,
  overview: `${BUSINESS.doctor} is the Ayurveda doctor in Medavakkam leading care at ${SITE_NAME}. Consultations focus on Prakriti (body constitution), digestion (Agni), lifestyle, and therapies suited to your goals — from Kerala Panchakarma and Ayurvedic massage to joint pain, women's wellness, and stress-related care. The clinic at ${FORMATTED_ADDRESS} serves patients from ${LOCAL_AREAS}, and across Chennai. Online consultations are available when you cannot visit in person.`,
  approach: [
    "Detailed history and Prakriti assessment before recommending therapies",
    "Plans that may include herbs, diet, Abhyanga, Shirodhara, or Panchakarma",
    "Clear guidance on what to expect — no one-size-fits-all protocols",
    "Follow-up in clinic or online as your case requires",
    "Coordination with existing medicines when you share your prescriptions",
  ],
  focusAreas: [
    {
      name: "Kerala Panchakarma",
      description:
        "Physician-planned detox and rejuvenation at our Panchakarma centre in Medavakkam.",
      href: "/panchakarma",
    },
    {
      name: "Joint & Pain Care",
      description:
        "Ayurvedic treatment for joint pain, knee concerns, and related stiffness.",
      href: "/knee-pain-treatment",
    },
    {
      name: "Women's Wellness",
      description:
        "PCOS Ayurveda treatment in Chennai with diet, herbs, and lifestyle support.",
      href: "/pcos-treatment",
    },
    {
      name: "Shirodhara & Stress Care",
      description:
        "Shirodhara treatment in Medavakkam when stress or migraine patterns are present.",
      href: "/shirodhara",
    },
    {
      name: "Ayurvedic Massage",
      description:
        "Abhyanga and therapeutic oil massage guided after consultation.",
      href: "/ayurvedic-massage",
    },
    {
      name: "Metabolic & Lifestyle Care",
      description:
        "Support for diabetes, fatty liver, weight, and skin concerns after assessment.",
      href: "/treatments",
    },
  ],
  whyChoose: [
    `Care led by ${BUSINESS.doctor} at a dedicated Ayurvedic clinic in Medavakkam`,
    "In-person visits on Velachery Main Road plus online consultation options",
    "Therapies selected after assessment — not a generic spa package",
    `Convenient for patients from ${LOCAL_AREAS}`,
  ],
  faq: [
    {
      question: "Who is the Ayurveda doctor at Harsha Vedic?",
      answer: `${BUSINESS.doctor} is the Ayurveda physician at Harsha Vedic in Medavakkam, Chennai. She plans consultations and therapies such as Panchakarma, Abhyanga, and Shirodhara after assessing your constitution and current concerns.`,
    },
    {
      question: "How do I book a consultation with an Ayurveda doctor in Medavakkam?",
      answer:
        "Request a consultation on this website, call +91-7904094949, or message on WhatsApp. Video consultations and in-person visits at the Medavakkam clinic are both available.",
    },
    {
      question: "What should I bring to my first visit?",
      answer:
        "Bring recent reports if you have them, a list of current medicines, and notes on your main symptoms, diet, and sleep. The free symptom tracker on this site can help you prepare.",
    },
    {
      question: "Where is the clinic located?",
      answer: `${SITE_NAME} is at ${FORMATTED_ADDRESS}. We serve patients from ${LOCAL_AREAS}, and across Chennai.`,
    },
  ],
} as const;

export function getDoctorPageUrl(): string {
  return `${SITE_URL}${DOCTOR_PAGE_PATH}`;
}
