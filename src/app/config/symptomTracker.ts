import { LOCAL_AREAS, SITE_NAME } from "./seo";

export const SYMPTOM_TRACKER_PATH = "/symptom-tracker";

/** Keep ≤70 chars for SERP titles. */
export const SYMPTOM_TRACKER_TITLE =
  "Ayurveda Symptom Tracker Medavakkam | Harsha Vedic";

/** Keep ≤155 chars for SERP snippets. */
export const SYMPTOM_TRACKER_DESCRIPTION =
  "Free online Ayurveda symptom tracker in Medavakkam, Chennai. Chat your symptoms — Dr. Harsita Devi J.K. reviews and contacts you for consultation.";

export const SYMPTOM_TRACKER_KEYWORDS =
  "Ayurveda symptom tracker, online Ayurveda symptom checker, Ayurvedic consultation Medavakkam, symptom chat Chennai, Ayurveda doctor Medavakkam, AI symptom intake Ayurveda, Harsha Vedic, Dr Harsita Devi J.K., report symptoms Ayurveda clinic";

export const SYMPTOM_TRACKER_H1 =
  "Online Ayurveda Symptom Tracker in Medavakkam, Chennai";

export const SYMPTOM_TRACKER_INTRO = `Describe your health concerns in a guided chat with ${SITE_NAME}. Our symptom assistant asks follow-up questions, collects your answers, and shares them with Dr. Harsita Devi J.K. so our Ayurveda clinic in Medavakkam can review your case and contact you — a practical first step before an in-person or online consultation for patients from ${LOCAL_AREAS}.`;

export const SYMPTOM_TRACKER_CONDITIONS = [
  {
    label: "Knee & joint pain",
    href: "/knee-pain-treatment",
    blurb: "Stiffness, arthritis discomfort, and mobility concerns",
  },
  {
    label: "Migraine & headaches",
    href: "/migraine-treatment",
    blurb: "Recurring headaches, light sensitivity, and stress-related pain",
  },
  {
    label: "PCOS & women's health",
    href: "/pcos-treatment",
    blurb: "Irregular cycles, hormonal imbalance, and related symptoms",
  },
  {
    label: "Digestive & liver concerns",
    href: "/fatty-liver-treatment",
    blurb: "Acidity, bloating, constipation, and fatty liver support",
  },
  {
    label: "Skin & hair issues",
    href: "/skin-care",
    blurb: "Acne, eczema, pigmentation, and hair fall patterns",
  },
  {
    label: "Diabetes & metabolic health",
    href: "/diabetes-treatment",
    blurb: "Blood sugar concerns, fatigue, and lifestyle imbalance",
  },
  {
    label: "Back & spine discomfort",
    href: "/back-pain-treatment",
    blurb: "Lumbar pain, sciatica-type symptoms, and stiffness",
  },
  {
    label: "Weight management",
    href: "/weight-loss",
    blurb: "Weight gain, energy dips, and diet-related concerns",
  },
] as const;

export const SYMPTOM_TRACKER_STEPS = [
  {
    title: "Share your main concern",
    description:
      "Type what you are feeling in plain language — pain, digestion, hormones, skin, stress, or anything else.",
  },
  {
    title: "Answer short follow-ups",
    description:
      "The assistant asks about duration, impact on daily life, related symptoms, and current medicines or care.",
  },
  {
    title: "Leave your contact details",
    description:
      "Share your name, phone number, and optional email so the clinic can reach you.",
  },
  {
    title: "Doctor reviews and contacts you",
    description:
      "Dr. Harsita Devi J.K. and the Harsha Vedic team review your summary and follow up by phone, WhatsApp, or email.",
  },
] as const;

export const SYMPTOM_TRACKER_FAQS = [
  {
    question: "What is the Ayurveda symptom tracker at Harsha Vedic?",
    answer:
      "It is a free guided chat on our website where you describe symptoms and answer follow-up questions. Your summary is sent to our Ayurveda clinic in Medavakkam, Chennai, so Dr. Harsita Devi J.K. can review it and contact you about next steps.",
  },
  {
    question: "Is the symptom tracker a medical diagnosis?",
    answer:
      "No. The chat collects information for clinic review only. It does not diagnose or prescribe. A physician consultation — in person at Medavakkam or online — is required for personalised Ayurvedic advice.",
  },
  {
    question: "Who should use the online symptom checker?",
    answer: `Anyone in ${LOCAL_AREAS}, or across Chennai and India, who wants a convenient first step before booking an Ayurvedic consultation. It helps if you have joint pain, migraine, PCOS concerns, digestion issues, skin or hair changes, metabolic symptoms, or stress and sleep problems.`,
  },
  {
    question: "How soon will a doctor contact me after I submit?",
    answer:
      "After you confirm your summary, our team reviews it in the clinic system and typically follows up by phone, WhatsApp, or email during clinic hours. For emergencies, call emergency services immediately instead of waiting for a callback.",
  },
  {
    question: "Can I still book a consultation directly?",
    answer:
      "Yes. You can book an Ayurvedic consultation online or call +91-7904094949 / WhatsApp anytime. The symptom tracker simply helps organise your history before that conversation.",
  },
] as const;
