import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { HelpCircle, Loader2, Send, Sparkles } from "lucide-react";
import { trackEvent } from "../analytics";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { SeoHead } from "../components/SeoHead";
import { ConfirmationAlert } from "../components/ConfirmationAlert";
import { SymptomTrackerStructuredData } from "../components/SymptomTrackerStructuredData";
import { FaqStructuredData } from "../components/FaqStructuredData";
import { ClinicRibbon } from "../components/ClinicRibbon";
import { PrimaryButton } from "../components/PrimaryButton";
import { ChakraBackdrop } from "../components/doctor-scroll/ChakraBackdrop";
import { useReducedMotion } from "motion/react";
import { HorizontalStory } from "../components/doctor-scroll/HorizontalStory";
import {
  MaskLine,
  Reveal,
  Ticker,
} from "../components/doctor-scroll/ScrollPrimitives";
import leafDoctorPng from "../../assets/leaf-doctor-doodle.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  SYMPTOM_TRACKER_CONDITIONS,
  SYMPTOM_TRACKER_DESCRIPTION,
  SYMPTOM_TRACKER_FAQS,
  SYMPTOM_TRACKER_H1,
  SYMPTOM_TRACKER_KEYWORDS,
  SYMPTOM_TRACKER_PATH,
  SYMPTOM_TRACKER_STEPS,
  SYMPTOM_TRACKER_TITLE,
} from "../config/symptomTracker";
import {
  ChatMessage,
  ChatState,
  createUserMessage,
  createWelcomeMessages,
  formatConcernForSubmission,
  initialChatState,
  processUserTurn,
} from "../lib/symptomChat";

type AlertState = {
  open: boolean;
  title: string;
  message: string;
  variant: "success" | "error";
};

const H1_MAIN = SYMPTOM_TRACKER_H1.replace(/ in Medavakkam, Chennai$/, "");
const H1_SPLIT = H1_MAIN.indexOf(" Symptom");
const H1_LEAD = H1_MAIN.slice(0, H1_SPLIT);
const H1_ACCENT = H1_MAIN.slice(H1_SPLIT + 1);
const H1_PLACE = SYMPTOM_TRACKER_H1.replace(/^.* in /, "in ");
const TRUST_CUES = [
  "Free to use",
  "Reviewed by Dr. Harsita Devi J.K.",
  "Follow-up by phone or WhatsApp",
];

const STARTER_CHIPS = [
  "Knee / joint pain",
  "Migraine / headaches",
  "PCOS / irregular periods",
  "Digestive issues",
  "Skin or hair concerns",
  "Stress / poor sleep",
];

export function SymptomTrackerPage() {
  const reduce = useReducedMotion() ?? false;
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createWelcomeMessages(),
  );
  const [state, setState] = useState<ChatState>(initialChatState());
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    open: false,
    title: "",
    message: "",
    variant: "success",
  });
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const userTurnCount = useRef(0);
  const startedTracked = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  const showAlert = (
    title: string,
    message: string,
    variant: AlertState["variant"] = "success",
  ) => {
    setAlert({ open: true, title, message, variant });
  };

  const submitIntake = async (
    answers: ChatState["answers"],
  ): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      const now = new Date();
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: answers.name,
          email: answers.email || "skipped",
          phone: answers.phone,
          date: now.toISOString().slice(0, 10),
          time: "Symptom Tracker",
          concern: formatConcernForSubmission(answers),
          source: "symptom-tracker",
          mainConcern: answers.mainConcern,
          duration: answers.duration,
          severity: answers.severity,
          details: answers.details,
          medications: answers.medications,
        }),
      });
      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }
      trackEvent("symptom_chat_submitted", {
        turn: userTurnCount.current,
        phase: "done",
      });
      showAlert(
        "Doctor will contact you soon",
        "Thank you for sharing your symptoms. Our team will review your details in the clinic system and get in touch by phone, WhatsApp, or email shortly. This is not a medical diagnosis — Dr. Harsita Devi J.K. will guide you on next steps.",
      );
      return true;
    } catch (err) {
      console.error(err);
      trackEvent("symptom_chat_error", {
        turn: userTurnCount.current,
        status: "submit_failed",
      });
      showAlert(
        "Unable to submit",
        "Something went wrong while saving your symptoms. Please reply “yes” again, or call us at 7904094949 / WhatsApp.",
        "error",
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUserText = async (
    text: string,
    source: "input" | "chip" = "input",
  ) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping || isSubmitting || state.phase === "done") return;

    if (!startedTracked.current) {
      startedTracked.current = true;
      trackEvent("symptom_chat_start", { source });
    }

    userTurnCount.current += 1;
    const turn = userTurnCount.current;
    const fromPhase = state.phase;

    trackEvent("symptom_chat_message_sent", {
      turn,
      phase: fromPhase,
      source,
      message_length: trimmed.length,
    });

    setInput("");
    setMessages((prev) => [...prev, createUserMessage(trimmed)]);
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 450 + Math.random() * 350));

    const result = processUserTurn(state, trimmed);
    setMessages((prev) => [...prev, ...result.replies]);
    setIsTyping(false);

    if (result.state.phase !== fromPhase) {
      trackEvent("symptom_chat_phase", {
        turn,
        from_phase: fromPhase,
        to_phase: result.state.phase,
      });
    }

    if (result.complete) {
      const ok = await submitIntake(result.state.answers);
      if (ok) {
        setState(result.state);
      } else {
        setState({ ...result.state, phase: "confirm" });
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-retry`,
            role: "assistant",
            content:
              "Submission did not go through. Reply “yes” to try again, or “edit” to start over.",
          },
        ]);
      }
    } else {
      setState(result.state);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleUserText(input, "input");
  };

  const resetChat = () => {
    trackEvent("symptom_chat_reset", {
      turn: userTurnCount.current,
      phase: state.phase,
    });
    userTurnCount.current = 0;
    startedTracked.current = false;
    setMessages(createWelcomeMessages());
    setState(initialChatState());
    setInput("");
    setIsTyping(false);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const showChips =
    state.phase === "main_concern" &&
    messages.filter((m) => m.role === "user").length === 0;

  return (
    <div className="relative min-h-screen overflow-x-clip text-amber-950">
      <ChakraBackdrop reduce={reduce} />
      <SeoHead
        title={SYMPTOM_TRACKER_TITLE}
        description={SYMPTOM_TRACKER_DESCRIPTION}
        keywords={SYMPTOM_TRACKER_KEYWORDS}
        path={SYMPTOM_TRACKER_PATH}
      />
      <SymptomTrackerStructuredData />
            <FaqStructuredData path="/symptom-tracker" faqs={SYMPTOM_TRACKER_FAQS} />
<Header />
      <main id="main-content" className="relative z-10 min-w-0">
        <div className="relative overflow-x-clip">
          <section className="relative overflow-hidden pb-16 pt-24 md:pb-24 md:pt-28">
            <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex items-center gap-2 text-sm text-ink-muted">
                  <li>
                    <Link to="/" className="transition hover:text-brand">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="font-medium text-brand">Symptom Tracker</li>
                </ol>
              </nav>

              <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] lg:gap-16 xl:gap-20">
                {/* Left — calm editorial column */}
                <div className="relative min-w-0">
                  <div className="mb-5 inline-flex items-center gap-2 border-b border-amber-800/50 pb-2 text-xs font-semibold tracking-[0.18em] text-amber-900 uppercase">
                    <Sparkles size={14} className="text-lux-gold" />
                    Free symptom intake
                  </div>
                  <h1 className="font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.2] font-bold tracking-tight text-amber-950">
                    <MaskLine reduce={reduce} delay={0.1} tight>
                      {H1_LEAD}
                    </MaskLine>
                    <MaskLine reduce={reduce} delay={0.22} tight>
                      <span className="inline-block leading-[1.2] font-minimal font-normal italic text-amber-800">
                        {H1_ACCENT}
                      </span>
                    </MaskLine>
                  </h1>
                  <p className="font-body mt-4 inline-block rounded-xl bg-white/70 px-3 py-1 text-xl font-medium text-lux-night backdrop-blur-sm">
                    {H1_PLACE}
                  </p>

                  <p className="font-body mt-7 max-w-lg rounded-xl bg-white/70 px-4 py-3 text-lg leading-relaxed text-lux-night backdrop-blur-sm">
                    A private guided chat. Dr. Harsita Devi J.K. reviews your
                    answers and follows up before you book a consultation.
                  </p>

                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {TRUST_CUES.map((cue) => (
                      <li
                        key={cue}
                        className="rounded-full border border-amber-900/20 bg-white/85 px-4 py-2 text-sm text-amber-950 shadow-sm"
                      >
                        {cue}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#how-it-works"
                    className="mt-9 inline-flex items-center justify-center rounded-full border border-amber-800 px-6 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-900 hover:text-white"
                  >
                    See how it works
                  </a>
                </div>

                {/* Right — chat as the focal panel */}
                <div className="relative min-w-0 lg:sticky lg:top-28">
                  <div
                    className="pointer-events-none absolute -inset-6 rounded-[2.25rem] bg-[radial-gradient(ellipse_at_70%_0%,rgba(198,163,90,0.35)_0%,transparent_55%)] blur-2xl"
                    aria-hidden
                  />
                  <div className="relative flex min-h-[560px] max-h-[min(78vh,720px)] flex-col overflow-hidden rounded-[1.75rem] border border-lux-gold/40 bg-gradient-to-b from-[#fbf8f1] to-white shadow-[0_32px_64px_-28px_rgba(6,26,18,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] lg:min-h-[620px]">
                    <div className="relative flex items-center gap-3 bg-gradient-to-r from-lux-night via-lux-forest to-brand-deep px-5 py-4">
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lux-gold/50 to-transparent"
                        aria-hidden
                      />
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-lux-gold/40 bg-white shadow-[0_0_0_3px_rgba(198,163,90,0.2)]">
                        <img
                          src={leafDoctorPng}
                          alt=""
                          width={40}
                          height={40}
                          className="h-9 w-9 object-contain"
                          decoding="async"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-body-heading text-base font-semibold text-lux-ivory">
                          Harsha Vedic Assistant
                        </p>
                        <p className="text-xs tracking-wide text-lux-gold-bright/85">
                          Reviewed by Dr. Harsita Devi J.K.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={resetChat}
                        className="cursor-pointer rounded-full border border-lux-gold/30 px-3 py-1.5 text-xs font-medium text-lux-gold-bright transition hover:bg-white/10"
                      >
                        Restart
                      </button>
                    </div>

                    <div
                      ref={messagesContainerRef}
                      className="flex-1 space-y-3.5 overflow-y-auto bg-[linear-gradient(180deg,rgba(244,239,228,0.55)_0%,rgba(255,255,255,0.9)_40%,rgba(236,253,245,0.35)_100%)] px-4 py-5 sm:px-5"
                      role="log"
                      aria-live="polite"
                      aria-relevant="additions"
                    >
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          {msg.role === "assistant" && (
                            <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-lux-gold/30 bg-white shadow-sm">
                              <img
                                src={leafDoctorPng}
                                alt=""
                                width={24}
                                height={24}
                                className="h-6 w-6 object-contain"
                                decoding="async"
                              />
                            </div>
                          )}
                          <div
                            className={`max-w-[82%] whitespace-pre-wrap px-3.5 py-2.5 text-sm leading-relaxed ${
                              msg.role === "user"
                                ? "rounded-2xl rounded-br-md bg-lux-forest text-lux-ivory shadow-[0_8px_20px_-10px_rgba(6,26,18,0.5)]"
                                : "rounded-2xl rounded-bl-md border border-brand-border/30 bg-white/95 text-ink shadow-[0_8px_20px_-12px_rgba(21,128,61,0.2)]"
                            }`}
                          >
                            {msg.content}
                          </div>
                        </div>
                      ))}

                      {isTyping && (
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-lux-gold/30 bg-white">
                            <img
                              src={leafDoctorPng}
                              alt=""
                              width={24}
                              height={24}
                              className="h-6 w-6 object-contain"
                              decoding="async"
                            />
                          </div>
                          <div className="flex gap-1.5 rounded-2xl rounded-bl-md border border-brand-border/30 bg-white px-3.5 py-2.5">
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-lux-gold" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-lux-gold [animation-delay:120ms]" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-lux-gold [animation-delay:240ms]" />
                          </div>
                        </div>
                      )}
                    </div>

                    {showChips && (
                      <div className="flex flex-wrap gap-2 border-t border-lux-gold/15 bg-lux-ivory/60 px-4 py-3 sm:px-5">
                        {STARTER_CHIPS.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => void handleUserText(chip, "chip")}
                            className="cursor-pointer rounded-full border border-lux-gold/30 bg-white/90 px-3 py-1.5 text-xs font-medium text-lux-forest transition hover:border-lux-gold hover:bg-lux-gold/10 sm:text-sm"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={onSubmit}
                      className="flex gap-2 border-t border-lux-gold/20 bg-white/90 p-3.5 sm:p-4"
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={
                          state.phase === "done"
                            ? "Intake complete — Restart to begin again"
                            : "Type your reply…"
                        }
                        disabled={
                          isTyping || isSubmitting || state.phase === "done"
                        }
                        className="min-w-0 flex-1 rounded-full border border-lux-gold/30 bg-lux-ivory/50 px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-subtle focus:border-lux-gold focus:ring-2 focus:ring-lux-gold/20 disabled:opacity-60"
                        autoComplete="off"
                        aria-label="Chat message"
                      />
                      <PrimaryButton
                        type="submit"
                        disabled={
                          !input.trim() ||
                          isTyping ||
                          isSubmitting ||
                          state.phase === "done"
                        }
                        className="h-auto shrink-0 rounded-full px-4 py-3"
                      >
                        {isSubmitting ? (
                          <Loader2 className="animate-spin" size={18} />
                        ) : (
                          <Send size={18} />
                        )}
                      </PrimaryButton>
                    </form>
                  </div>

                  <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-subtle sm:text-xs">
                    Not for emergencies. Clinic review only — not a substitute
                    for consultation with{" "}
                    <Link
                      to="/#consultation"
                      className="font-medium text-amber-900 hover:underline"
                    >
                      Dr. Harsita Devi J.K.
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <ClinicRibbon />

          <HorizontalStory
            id="how-it-works"
            heading="How it works"
            tone="warm"
            reduce={reduce}
            items={SYMPTOM_TRACKER_STEPS.map((step, index) => ({
              key: step.title,
              eyebrow: `Step ${String(index + 1).padStart(2, "0")}`,
              title: step.title,
              body: step.description,
            }))}
          />

          <HorizontalStory
            id="conditions"
            heading="Common concerns you can report"
            tone="warm"
            reduce
            items={SYMPTOM_TRACKER_CONDITIONS.map((item) => ({
              key: item.href,
              eyebrow: "Report a concern",
              title: item.label,
              body: item.blurb,
              href: item.href,
            }))}
          />

          <Ticker
            words={SYMPTOM_TRACKER_CONDITIONS.map((item) => item.label)}
            reduce={reduce}
            tone="warm"
          />

          <SymptomFaq reduce={reduce} />
        </div>
      </main>
      <Footer />
      <FloatingCTA />
      <ConfirmationAlert
        open={alert.open}
        onOpenChange={(open) => setAlert((a) => ({ ...a, open }))}
        title={alert.title}
        message={alert.message}
        variant={alert.variant}
      />
    </div>
  );
}

function SymptomFaq({ reduce }: { reduce: boolean }) {
  const view = reduce ? undefined : ({ once: true, amount: 0.2 } as const);
  return (
    <section
      aria-labelledby="symptom-faq-heading"
      className="relative px-4 py-32 sm:px-6"
    >
      <div className="container mx-auto max-w-3xl">
        <Reveal reduce={reduce} view={view}>
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-900/20 bg-white/80 px-4 py-2 text-sm font-semibold text-amber-900 shadow-sm">
              <HelpCircle size={16} /> Symptom Tracker FAQ
            </span>
            <h2
              id="symptom-faq-heading"
              className="font-heading text-4xl font-bold text-amber-950 md:text-6xl"
            >
              Frequently asked{" "}
              <span className="font-minimal font-normal italic text-amber-800">
                questions
              </span>
            </h2>
          </div>
        </Reveal>
        <Accordion type="single" collapsible className="space-y-3">
          {SYMPTOM_TRACKER_FAQS.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`symptom-faq-${index}`}
              className="rounded-2xl border border-amber-900/15 bg-white/85 px-5 shadow-sm"
            >
              <AccordionTrigger className="py-5 text-left font-semibold text-amber-950 hover:text-amber-800 hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 leading-relaxed text-amber-950/75">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
