/**
 * Question-phrased sections for the /blog and /treatments index pages.
 * Plain strings only: scripts/prerender-seo.mjs reads these to build the static HTML.
 * Clinic should review this copy before it goes live.
 */
export type IndexQuestion = { question: string; answer: string };

export const BLOG_INDEX_QUESTIONS: IndexQuestion[] = [
  {
    question: "What is Panchakarma?",
    answer:
      "Panchakarma, meaning 'five actions' in Sanskrit, is Ayurveda's detox and rejuvenation programme. A typical programme runs 7 to 21 days and is matched to your body constitution.",
  },
  {
    question: "Does Ayurvedic treatment suit everyone?",
    answer:
      "No. A qualified physician assesses your constitution and health before advising any programme, especially if you are pregnant, have a chronic condition or take medication.",
  },
  {
    question: "How can I describe my symptoms to an Ayurveda doctor?",
    answer:
      "Note when each symptom started, how often it happens, what makes it better or worse, and any medicines you already take. The article on describing symptoms covers this in detail.",
  },
];

export const TREATMENTS_INDEX_QUESTIONS: IndexQuestion[] = [
  {
    question: "Which treatment is right for me?",
    answer:
      "A physician assesses your body constitution (Prakriti), digestion and current concerns before recommending therapies such as Panchakarma, Shirodhara or Ayurvedic massage.",
  },
  {
    question: "Can I book an Ayurveda consultation online?",
    answer:
      "Yes. Video consultations are available for patients across India, and in-person visits are at the Medavakkam clinic.",
  },
  {
    question: "Where is the clinic?",
    answer:
      "Harsha Vedic is at Plot no 4, shop no 7, 1st floor, Velachery Main Road, Medavakkam, Chennai 600100.",
  },
];
