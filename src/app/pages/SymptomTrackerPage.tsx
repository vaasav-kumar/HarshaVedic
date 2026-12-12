import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, HelpCircle, Loader2, Send, Sparkles } from "lucide-react";
import { trackEvent } from "../analytics";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { SeoHead } from "../components/SeoHead";
import { ConfirmationAlert } from "../components/ConfirmationAlert";
import { SymptomTrackerStructuredData } from "../components/SymptomTrackerStructuredData";
import { SoftSectionEdges } from "../components/SoftSectionEdges";
import { ClinicRibbon } from "../components/ClinicRibbon";
import { PrimaryButton } from "../components/PrimaryButton";
import leafDoctorPng from "../../assets/leaf-doctor-doodle.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { ds } from "../designSystem";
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

const STARTER_CHIPS = [
  "Knee / joint pain",
  "Migraine / headaches",
  "PCOS / irregular periods",
  "Digestive issues",
  "Skin or hair concerns",
  "Stress / poor sleep",
];

export function SymptomTrackerPage() {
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
              'Submission did not go through. Reply “yes” to try again, or “edit” to start over.',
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
    <div className="min-h-screen overflow-x-hidden bg-surface">
      <SeoHead
        title={SYMPTOM_TRACKER_TITLE}
        description={SYMPTOM_TRACKER_DESCRIPTION}
        keywords={SYMPTOM_TRACKER_KEYWORDS}
        path={SYMPTOM_TRACKER_PATH}
      />
      <SymptomTrackerStructuredData />
      <Header />
      <main id="main-content" className="min-w-0">
        <div className="relative overflow-x-clip bg-gradient-to-b from-lux-ivory via-brand-mist/45 to-surface">
          <SoftSectionEdges />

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

              <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14">
                {/* Left — calm editorial column */}
                <div className="relative min-w-0">
                  <div className="mb-5 inline-flex items-center gap-2 border-b border-lux-gold/50 pb-2 text-xs font-semibold tracking-[0.18em] text-lux-forest uppercase">
                    <Sparkles size={14} className="text-lux-gold" />
                    Free symptom intake
                  </div>
                  <h1 className="font-body-heading mb-4 text-3xl font-bold leading-[1.2] tracking-tight text-lux-night sm:text-4xl lg:text-[2.75rem]">
                    {SYMPTOM_TRACKER_H1.replace(
                      / in Medavakkam, Chennai$/,
                      "",
                    )}
                    <span className="mt-1 block bg-gradient-to-r from-brand to-lux-gold bg-clip-text text-2xl text-transparent sm:text-3xl">
                      in Medavakkam, Chennai
                    </span>
                  </h1>
                  <p className="mb-8 max-w-md text-base leading-relaxed text-ink-muted">
                    A private guided chat. Dr. Harsita Devi J.K. reviews your
                    answers and follows up — before you book a consult.
                  </p>

                  <div className="relative border-l border-lux-gold/40 pl-5">
                    {SYMPTOM_TRACKER_STEPS.map((step, index) => (
                      <div
                        key={step.title}
                        id={`step-${index + 1}`}
                        className="relative pb-5 last:pb-0"
                      >
                        <span className="absolute -left-[1.6rem] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-lux-forest text-[10px] font-bold text-lux-gold-bright ring-4 ring-lux-ivory">
                          {index + 1}
                        </span>
                        <p className="font-body-heading text-sm font-semibold text-ink">
                          {step.title}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-8 hidden text-sm text-ink-subtle lg:block">
                    Start on the right — it takes a few minutes.
                  </p>
                </div>

                {/* Right — chat as the focal panel */}
                <div className="relative min-w-0">
                  <div
                    className="pointer-events-none absolute -inset-6 rounded-[2.25rem] bg-[radial-gradient(ellipse_at_70%_0%,rgba(198,163,90,0.35)_0%,transparent_55%)] blur-2xl"
                    aria-hidden
                  />
                  <div
                    className="relative flex min-h-[560px] max-h-[min(78vh,720px)] flex-col overflow-hidden rounded-[1.75rem] border border-lux-gold/40 bg-gradient-to-b from-[#fbf8f1] to-white shadow-[0_32px_64px_-28px_rgba(6,26,18,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] lg:min-h-[620px]"
                  >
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
                      className="font-medium text-brand hover:underline"
                    >
                      Dr. Harsita Devi J.K.
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          <ClinicRibbon />

          <section className="relative py-12 md:py-16">
            <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
              <div className={ds.sectionIntro}>
                <h2 className={ds.h2}>
                  Common concerns you can{" "}
                  <span className={ds.h2Accent}>report</span>
                </h2>
                <p className={ds.lead}>
                  Start the chat with any concern below, or describe something
                  else in your own words — then explore related Ayurvedic
                  treatments when you are ready.
                </p>
              </div>

              <ul className="mx-auto grid w-full max-w-6xl gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                {SYMPTOM_TRACKER_CONDITIONS.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="group relative flex h-full cursor-pointer items-start gap-4 overflow-hidden rounded-3xl border border-brand-border/45 bg-white/80 p-5 shadow-[0_14px_36px_-22px_rgba(21,128,61,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:bg-white hover:shadow-[0_22px_48px_-20px_rgba(21,128,61,0.35)]"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ${
                          index % 2 === 0
                            ? "bg-gradient-to-br from-brand to-brand-strong"
                            : "bg-gradient-to-br from-accent to-accent-strong"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="min-w-0 flex-1 pr-1">
                        <h3 className="font-body-heading text-base font-semibold text-ink transition-colors group-hover:text-brand sm:text-lg">
                          {item.label}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-ink-muted">
                          {item.blurb}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 shrink-0 text-brand/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                        size={20}
                      />
                      <span
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100 ${
                          index % 2 === 0
                            ? "from-brand to-brand-strong"
                            : "from-accent to-accent-strong"
                        }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-ink-muted">
                Prefer to speak with someone first?{" "}
                <Link
                  to="/#consultation"
                  className="font-medium text-brand hover:underline"
                >
                  Book an Ayurvedic consultation
                </Link>
                , browse{" "}
                <Link
                  to="/treatments"
                  className="font-medium text-brand hover:underline"
                >
                  all treatments
                </Link>
                , or read{" "}
                <Link
                  to="/blog/how-to-describe-symptoms-ayurveda"
                  className="font-medium text-brand hover:underline"
                >
                  how to describe symptoms to an Ayurveda doctor
                </Link>
                .
              </p>
            </div>
          </section>

          <section className="relative py-12 md:py-16">
            <div className="container relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
              <div className={`${ds.sectionIntro} mb-8`}>
                <div className={ds.badge}>
                  <HelpCircle size={16} />
                  <span className="font-semibold">Symptom Tracker FAQ</span>
                </div>
                <h2 className={ds.h2}>
                  Frequently asked{" "}
                  <span className={ds.h2Accent}>questions</span>
                </h2>
                <p className={ds.lead}>
                  Answers about our online Ayurveda symptom checker in
                  Medavakkam, Chennai
                </p>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {SYMPTOM_TRACKER_FAQS.map((item, index) => (
                  <AccordionItem
                    key={item.question}
                    value={`symptom-faq-${index}`}
                    className="rounded-2xl border border-brand-border/50 bg-white/80 px-5 shadow-sm backdrop-blur-sm"
                  >
                    <AccordionTrigger className="py-5 text-left font-semibold text-ink hover:text-brand hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 leading-relaxed text-ink-muted">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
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
