/**
 * Genuine Google reviews — wording matches GBP screenshots provided by the clinic.
 */
export type Testimonial = {
  quote: string;
  author: string;
  rating?: 5 | 4 | 3;
  gender: "female" | "male";
};

export const TESTIMONIALS: Testimonial[] = [
  {
    author: "Sundarlal Mugundu",
    rating: 5,
    gender: "male",
    quote:
      "Dr Harsita is a young and dynamic doctor with a deep knowledge in Ayurveda. I got treatment for my backpain and now I feel better. She advised both panchakarma therapy and internal medicines. Thanks to Harsha Vedic Ayurveda Clinic and Wellness Center.",
  },
  {
    author: "N S Kannan",
    rating: 5,
    gender: "male",
    quote:
      "I had panchakarma therapy at HARSHA VEDIC AYURVEDA CLINIC AND WELLNESS CENTER. Dr Harsita madam guided me on prakriti assessment, lifestyle guidance, yoga, meditation and Diet guidance. Small clinic but well organised. Therapist is also very Good. Overall Very Good. Must visit for therapy and consultation.",
  },
  {
    author: "Ashwini Parvatha",
    rating: 5,
    gender: "female",
    quote:
      "Its a wonderful place for authentic Ayurveda treatment. Dr. Harsita is knowledgeable and gives the best guidance based on individual needs. I can really see a lot of difference in my health with her treatments and guidances.",
  },
  {
    author: "Vinotha M",
    rating: 5,
    gender: "female",
    quote:
      "Exceptional doctor. Visited harsha vedic pharmacy nd had a very good experience. The medicines were well explained, the services was quick nd friendly and Dr Harsita was very helpful in explaining each medicine.",
  },
];
