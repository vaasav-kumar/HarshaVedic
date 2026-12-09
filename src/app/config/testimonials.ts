/**
 * Genuine Google reviews — wording matches GBP screenshots provided by the clinic.
 */
export type Testimonial = {
  quote: string;
  author: string;
  /** Optional context shown under the name, e.g. "Google review" */
  sourceLabel?: string;
  rating?: 5 | 4 | 3;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    author: "Sundarlal Mugundu",
    rating: 5,
    sourceLabel: "Google review",
    quote:
      "Dr Harsita is a young and dynamic doctor with a deep knowledge in Ayurveda. I got treatment for my backpain and now I feel better. She advised both panchakarma therapy and internal medicines. Thanks to Harsha Vedic Ayurveda Clinic and Wellness Center.",
  },
  {
    author: "N S Kannan",
    rating: 5,
    sourceLabel: "Google review",
    quote:
      "I had panchakarma therapy at HARSHA VEDIC AYURVEDA CLINIC AND WELLNESS CENTER. Dr Harsita madam guided me on prakriti assessment, lifestyle guidance, yoga, meditation and Diet guidance. Small clinic but well organised. Therapist is also very Good. Overall Very Good. Must visit for therapy and consultation.",
  },
  {
    author: "Srikanth L",
    rating: 5,
    sourceLabel: "Google review",
    quote:
      "Recently my wife visited this clinic. Before visiting we never had faith in Ayurvedic treatment. But Dr. Harshita seems to be experienced and diagnosed the problem and provided solution. I strongly recommend to visit this clinic. More important as the medicines have no side effects",
  },
  {
    author: "kamlesh mahadevan",
    rating: 5,
    sourceLabel: "Google review",
    quote:
      "Dr Harsita is a wonderful person. She is very down to Earth. I took treatment for my neckpain from her. Panchakarma therapy and few medicines worked wonderfully ! Thankyou Mam!!",
  },
];
