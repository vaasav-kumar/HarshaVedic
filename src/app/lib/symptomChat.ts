export type ChatRole = "assistant" | "user";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

export type CollectedAnswers = {
  mainConcern: string;
  duration: string;
  severity: string;
  details: string;
  medications: string;
  name: string;
  phone: string;
  email: string;
};

export type ConversationPhase =
  | "main_concern"
  | "followups"
  | "name"
  | "phone"
  | "email"
  | "confirm"
  | "done";

type FollowUp = {
  id: keyof Pick<
    CollectedAnswers,
    "duration" | "severity" | "details" | "medications"
  >;
  question: string;
};

const GENERIC_FOLLOWUPS: FollowUp[] = [
  {
    id: "duration",
    question:
      "Thank you for sharing. How long have you been experiencing this — days, weeks, months, or longer?",
  },
  {
    id: "severity",
    question:
      "On a scale of 1–10, how much does this affect your daily life right now?",
  },
  {
    id: "details",
    question:
      "Are there any other symptoms that come along with this — sleep changes, digestion, stress, or anything else you notice?",
  },
  {
    id: "medications",
    question:
      "Are you currently on any medicines, supplements, or treatments for this?",
  },
];

const TOPIC_FOLLOWUPS: { keywords: string[]; followups: FollowUp[] }[] = [
  {
    keywords: [
      "knee",
      "joint",
      "arthritis",
      "pain",
      "back",
      "spine",
      "sciatica",
      "neck",
      "shoulder",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How long have you had this pain, and does it come and go or stay constant?",
      },
      {
        id: "severity",
        question:
          "Does the pain worsen with walking, climbing stairs, sitting, or at night? Rate discomfort from 1–10.",
      },
      {
        id: "details",
        question:
          "Is there swelling, stiffness in the morning, numbness, or tingling anywhere?",
      },
      {
        id: "medications",
        question:
          "Have you tried painkillers, physiotherapy, or any other treatment so far?",
      },
    ],
  },
  {
    keywords: [
      "migraine",
      "headache",
      "head ache",
      "vertigo",
      "dizziness",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How often do the headaches occur, and how long does each episode usually last?",
      },
      {
        id: "severity",
        question:
          "Do you get nausea, sensitivity to light or sound, or aura before the headache? How severe is it (1–10)?",
      },
      {
        id: "details",
        question:
          "What typically triggers them — stress, screen time, missed meals, sleep, or hormones?",
      },
      {
        id: "medications",
        question:
          "Are you taking any migraine or pain medicines currently?",
      },
    ],
  },
  {
    keywords: [
      "pcos",
      "pcod",
      "period",
      "menstrual",
      "hormone",
      "fertility",
      "ovary",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How long have your cycles been irregular, and what is a typical cycle length for you?",
      },
      {
        id: "severity",
        question:
          "Do you also notice weight changes, acne, hair fall, excess facial hair, or mood swings?",
      },
      {
        id: "details",
        question:
          "Have you had recent blood tests or an ultrasound related to this? Any findings you can share?",
      },
      {
        id: "medications",
        question:
          "Are you on hormonal medicines, metformin, or any supplements right now?",
      },
    ],
  },
  {
    keywords: [
      "digest",
      "stomach",
      "gas",
      "bloating",
      "constipation",
      "acidity",
      "ibs",
      "gut",
      "liver",
      "fatty",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How long have these digestive issues been present, and are they worse after certain meals?",
      },
      {
        id: "severity",
        question:
          "How much do they disrupt your day (1–10)? Any nausea, reflux, or bowel irregularity?",
      },
      {
        id: "details",
        question:
          "What does a usual day of eating look like, and how is your appetite and energy?",
      },
      {
        id: "medications",
        question:
          "Are you taking antacids, digestive enzymes, or any other gut-related medicines?",
      },
    ],
  },
  {
    keywords: [
      "skin",
      "acne",
      "eczema",
      "psoriasis",
      "hair",
      "rash",
      "itch",
      "pigmentation",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How long have you noticed these skin or hair changes?",
      },
      {
        id: "severity",
        question:
          "Is there itching, burning, flaking, or hair thinning? How concerning is it for you (1–10)?",
      },
      {
        id: "details",
        question:
          "Have you noticed links with diet, stress, weather, or your menstrual cycle?",
      },
      {
        id: "medications",
        question:
          "What creams, shampoos, or medicines have you already tried?",
      },
    ],
  },
  {
    keywords: [
      "weight",
      "obesity",
      "diabetes",
      "sugar",
      "thyroid",
      "cholesterol",
      "bp",
      "blood pressure",
    ],
    followups: [
      {
        id: "duration",
        question:
          "How long has this been a concern, and have recent labs shown any changes?",
      },
      {
        id: "severity",
        question:
          "How is your energy, sleep, and appetite day to day? Rate impact on life from 1–10.",
      },
      {
        id: "details",
        question:
          "Do you have related issues like fatigue, thirst, cravings, or family history of metabolic conditions?",
      },
      {
        id: "medications",
        question:
          "Are you currently on medicines for sugar, thyroid, cholesterol, or blood pressure?",
      },
    ],
  },
  {
    keywords: ["stress", "anxiety", "sleep", "insomnia", "depression", "fatigue"],
    followups: [
      {
        id: "duration",
        question:
          "How long have you been dealing with this stress, sleep, or energy issue?",
      },
      {
        id: "severity",
        question:
          "How much does it affect work, relationships, or sleep quality (1–10)?",
      },
      {
        id: "details",
        question:
          "Do you notice racing thoughts, low mood, body tension, or digestive changes with it?",
      },
      {
        id: "medications",
        question:
          "Are you taking any medicines, herbs, or seeing a counselor currently?",
      },
    ],
  },
];

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createAssistantMessage(content: string): ChatMessage {
  return { id: uid(), role: "assistant", content };
}

export function createUserMessage(content: string): ChatMessage {
  return { id: uid(), role: "user", content };
}

export function createWelcomeMessages(): ChatMessage[] {
  return [
    createAssistantMessage(
      "Namaste. I'm the Harsha Vedic symptom assistant. Share what you're experiencing — pain, digestion, hormones, skin, stress, or anything else — and I'll ask a few short questions so Dr. Harsita Devi J.K. can review your case. This is not a diagnosis; a physician will follow up with you.",
    ),
    createAssistantMessage(
      "What is your main symptom or health concern today?",
    ),
  ];
}

export function emptyAnswers(): CollectedAnswers {
  return {
    mainConcern: "",
    duration: "",
    severity: "",
    details: "",
    medications: "",
    name: "",
    phone: "",
    email: "",
  };
}

export function pickFollowups(concern: string): FollowUp[] {
  const lower = concern.toLowerCase();
  for (const topic of TOPIC_FOLLOWUPS) {
    if (topic.keywords.some((k) => lower.includes(k))) {
      return topic.followups;
    }
  }
  return GENERIC_FOLLOWUPS;
}

export type ChatState = {
  phase: ConversationPhase;
  followups: FollowUp[];
  followupIndex: number;
  answers: CollectedAnswers;
};

export function initialChatState(): ChatState {
  return {
    phase: "main_concern",
    followups: [],
    followupIndex: 0,
    answers: emptyAnswers(),
  };
}

export type TurnResult = {
  state: ChatState;
  replies: ChatMessage[];
  complete: boolean;
};

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10;
}

function isValidEmail(value: string) {
  if (!value.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function processUserTurn(
  state: ChatState,
  rawInput: string,
): TurnResult {
  const input = rawInput.trim();
  if (!input) {
    return {
      state,
      replies: [
        createAssistantMessage("Please type a short reply so I can continue."),
      ],
      complete: false,
    };
  }

  const answers = { ...state.answers };
  const replies: ChatMessage[] = [];

  if (state.phase === "main_concern") {
    answers.mainConcern = input;
    const followups = pickFollowups(input);
    replies.push(createAssistantMessage(followups[0].question));
    return {
      state: {
        phase: "followups",
        followups,
        followupIndex: 0,
        answers,
      },
      replies,
      complete: false,
    };
  }

  if (state.phase === "followups") {
    const current = state.followups[state.followupIndex];
    answers[current.id] = input;
    const nextIndex = state.followupIndex + 1;
    if (nextIndex < state.followups.length) {
      replies.push(
        createAssistantMessage(state.followups[nextIndex].question),
      );
      return {
        state: {
          ...state,
          followupIndex: nextIndex,
          answers,
        },
        replies,
        complete: false,
      };
    }
    replies.push(
      createAssistantMessage(
        "Thank you — that helps a lot. May I have your full name so our doctor can reach you?",
      ),
    );
    return {
      state: { ...state, phase: "name", answers },
      replies,
      complete: false,
    };
  }

  if (state.phase === "name") {
    if (input.length < 2) {
      return {
        state,
        replies: [
          createAssistantMessage(
            "Please share your full name (at least 2 characters).",
          ),
        ],
        complete: false,
      };
    }
    answers.name = input;
    replies.push(
      createAssistantMessage(
        `Nice to meet you, ${input.split(" ")[0]}. What is the best phone number to reach you on?`,
      ),
    );
    return {
      state: { ...state, phase: "phone", answers },
      replies,
      complete: false,
    };
  }

  if (state.phase === "phone") {
    if (!isValidPhone(input)) {
      return {
        state,
        replies: [
          createAssistantMessage(
            "Please enter a valid 10-digit mobile number so we can call or WhatsApp you.",
          ),
        ],
        complete: false,
      };
    }
    answers.phone = input;
    replies.push(
      createAssistantMessage(
        "Almost done. What is your email address? (You can type “skip” if you prefer not to share.)",
      ),
    );
    return {
      state: { ...state, phase: "email", answers },
      replies,
      complete: false,
    };
  }

  if (state.phase === "email") {
    const skipped = /^(skip|no|n\/a|na|-)$/i.test(input);
    const email = skipped ? "" : input;
    if (!skipped && !isValidEmail(email)) {
      return {
        state,
        replies: [
          createAssistantMessage(
            "That email doesn’t look quite right. Please enter a valid email, or type “skip”.",
          ),
        ],
        complete: false,
      };
    }
    answers.email = email;
    const summary = [
      `Here’s a quick summary for Dr. Harsita:`,
      `• Concern: ${answers.mainConcern}`,
      `• Duration: ${answers.duration}`,
      `• Impact: ${answers.severity}`,
      `• Related details: ${answers.details}`,
      `• Current care: ${answers.medications}`,
      `• Contact: ${answers.name} · ${answers.phone}${answers.email ? ` · ${answers.email}` : ""}`,
      ``,
      `Reply “yes” to submit this to our clinic, or “edit” to start over.`,
    ].join("\n");
    replies.push(createAssistantMessage(summary));
    return {
      state: { ...state, phase: "confirm", answers },
      replies,
      complete: false,
    };
  }

  if (state.phase === "confirm") {
    if (/^(yes|y|ok|okay|submit|confirm|sure)$/i.test(input)) {
      replies.push(
        createAssistantMessage(
          "Submitting your symptom summary to Harsha Vedic…",
        ),
      );
      return {
        state: { ...state, phase: "done", answers },
        replies,
        complete: true,
      };
    }
    if (/^(edit|restart|start over|no|reset)$/i.test(input)) {
      replies.push(
        createAssistantMessage(
          "No problem — let’s start fresh. What is your main symptom or health concern today?",
        ),
      );
      return {
        state: initialChatState(),
        replies,
        complete: false,
      };
    }
    replies.push(
      createAssistantMessage(
        'Please reply “yes” to submit, or “edit” to start over.',
      ),
    );
    return { state, replies, complete: false };
  }

  return {
    state,
    replies: [
      createAssistantMessage(
        "This intake is complete. Our doctor will review your symptoms and contact you soon.",
      ),
    ],
    complete: false,
  };
}

export function formatConcernForSubmission(answers: CollectedAnswers): string {
  return [
    "[Symptom Tracker Intake]",
    `Main concern: ${answers.mainConcern}`,
    `Duration: ${answers.duration}`,
    `Impact / severity: ${answers.severity}`,
    `Related details: ${answers.details}`,
    `Current medications / care: ${answers.medications}`,
  ].join("\n");
}
