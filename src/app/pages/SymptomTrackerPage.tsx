import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  HelpCircle,
  Loader2,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { trackEvent } from "../analytics";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { SeoHead } from "../components/SeoHead";
import { ConfirmationAlert } from "../components/ConfirmationAlert";
import { SymptomTrackerStructuredData } from "../components/SymptomTrackerStructuredData";
import { LeafDoctorDoodle } from "../components/LeafDoctorDoodle";
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { LOCAL_AREAS } from "../config/seo";
import {
  SYMPTOM_TRACKER_CONDITIONS,
  SYMPTOM_TRACKER_DESCRIPTION,
  SYMPTOM_TRACKER_FAQS,
  SYMPTOM_TRACKER_H1,
  SYMPTOM_TRACKER_INTRO,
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
    <div className="min-h-screen bg-white overflow-x-hidden">
      <SeoHead
        title={SYMPTOM_TRACKER_TITLE}
        description={SYMPTOM_TRACKER_DESCRIPTION}
        keywords={SYMPTOM_TRACKER_KEYWORDS}
        path={SYMPTOM_TRACKER_PATH}
      />
      <SymptomTrackerStructuredData />
      <Header />
      <main id="main-content" className="min-w-0">
        <section className="relative pt-24 pb-6 md:pt-28 md:pb-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-amber-50 to-green-100" />
          <div className="absolute top-20 right-10 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25" />
          <div className="hidden md:block absolute top-28 right-8 lg:right-20 opacity-90 pointer-events-none z-[1]">
            <LeafDoctorDoodle
              character="vata"
              float
              className="w-28 lg:w-36"
            />
          </div>
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 text-sm text-gray-600">
                <li>
                  <Link to="/" className="hover:text-green-700 transition">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-green-700 font-medium">Symptom Tracker</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm text-green-800 rounded-full text-sm shadow-md border border-green-200 mb-4">
                <Sparkles size={16} className="text-amber-600" />
                <span className="font-semibold">
                  Free Online Ayurveda Symptom Checker
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-3">
                {SYMPTOM_TRACKER_H1}
              </h1>
              <p className="text-base text-gray-700 leading-relaxed max-w-2xl">
                {SYMPTOM_TRACKER_INTRO}
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-20 bg-gradient-to-b from-transparent to-white">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto">
              <div className="rounded-3xl border border-green-100 bg-white/90 backdrop-blur-sm shadow-xl overflow-hidden flex flex-col min-h-[560px] max-h-[min(78vh,720px)]">
                <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-green-100 bg-gradient-to-r from-green-700 to-green-800 text-white">
                  <div className="w-10 h-10 rounded-2xl bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <LeafDoctorDoodle
                      character="leaf-doctor"
                      className="w-10 h-10"
                      alt=""
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold leading-tight">
                      Harsha Vedic Assistant
                    </p>
                    <p className="text-xs text-green-100">
                      Guided intake · Reviewed by Dr. Harsita Devi J.K.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetChat}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition"
                  >
                    Restart
                  </button>
                </div>

                <div
                  ref={messagesContainerRef}
                  className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4 bg-gradient-to-b from-green-50/40 to-amber-50/30"
                  role="log"
                  aria-live="polite"
                  aria-relevant="additions"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 mt-0.5 shadow-sm border border-green-100">
                          <LeafDoctorDoodle
                            character="leaf-doctor"
                            className="w-7 h-7"
                            alt=""
                          />
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                          msg.role === "user"
                            ? "bg-gradient-to-r from-green-600 to-green-700 text-white rounded-br-md"
                            : "bg-white text-gray-800 border border-green-100 rounded-bl-md"
                        }`}
                      >
                        {msg.content}
                      </div>
                      {msg.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <User size={14} className="text-amber-800" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-2.5 items-center">
                      <div className="w-8 h-8 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 border border-green-100">
                        <LeafDoctorDoodle
                          character="leaf-doctor"
                          className="w-7 h-7"
                          alt=""
                        />
                      </div>
                      <div className="bg-white border border-green-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:120ms]" />
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:240ms]" />
                      </div>
                    </div>
                  )}
                </div>

                {showChips && (
                  <div className="px-4 sm:px-5 pb-2 flex flex-wrap gap-2 border-t border-green-50 pt-3 bg-white">
                    {STARTER_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void handleUserText(chip, "chip")}
                        className="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-green-200 text-green-800 bg-green-50 hover:bg-green-100 transition"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={onSubmit}
                  className="p-3 sm:p-4 border-t border-green-100 bg-white flex gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      state.phase === "done"
                        ? "Intake complete — tap Restart to begin again"
                        : "Type your reply…"
                    }
                    disabled={isTyping || isSubmitting || state.phase === "done"}
                    className="flex-1 min-w-0 rounded-2xl border border-green-200 bg-green-50/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 disabled:opacity-60"
                    autoComplete="off"
                    aria-label="Chat message"
                  />
                  <Button
                    type="submit"
                    disabled={
                      !input.trim() ||
                      isTyping ||
                      isSubmitting ||
                      state.phase === "done"
                    }
                    className="rounded-2xl px-4 h-auto bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-md"
                    aria-label="Send message"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <Send size={18} />
                    )}
                  </Button>
                </form>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4 max-w-lg mx-auto leading-relaxed">
                For emergencies, call emergency services. This chat helps collect
                information for a clinic review — it does not replace an in-person
                or online consultation with{" "}
                <Link
                  to="/#consultation"
                  className="text-green-700 font-medium hover:underline"
                >
                  Dr. Harsita Devi J.K.
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white border-t border-green-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              How the Ayurveda symptom tracker works
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              A short guided intake designed for patients in Medavakkam and
              across {LOCAL_AREAS} who want clearer next steps before booking
              care.
            </p>
            <ol className="grid sm:grid-cols-2 gap-5">
              {SYMPTOM_TRACKER_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  id={`step-${index + 1}`}
                  className="rounded-2xl border border-green-100 bg-green-50/40 p-5"
                >
                  <p className="text-xs font-semibold text-green-700 mb-1">
                    Step {index + 1}
                  </p>
                  <h3 className="font-body-heading font-semibold text-gray-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-gradient-to-br from-amber-50/60 to-green-50/50">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Common concerns you can report
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              Start the chat with any concern below, or describe something else
              in your own words. Explore related Ayurvedic treatments at our
              clinic when you are ready.
            </p>
            <ul className="grid sm:grid-cols-2 gap-4">
              {SYMPTOM_TRACKER_CONDITIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="block h-full rounded-2xl border border-green-100 bg-white/90 p-4 hover:border-green-300 hover:shadow-md transition"
                  >
                    <span className="font-semibold text-green-800">
                      {item.label}
                    </span>
                    <p className="text-sm text-gray-600 mt-1">{item.blurb}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-600">
              Prefer to speak with someone first?{" "}
              <Link
                to="/#consultation"
                className="text-green-700 font-medium hover:underline"
              >
                Book an Ayurvedic consultation
              </Link>
              , browse{" "}
              <Link
                to="/treatments"
                className="text-green-700 font-medium hover:underline"
              >
                all treatments
              </Link>
              , or read{" "}
              <Link
                to="/blog/how-to-describe-symptoms-ayurveda"
                className="text-green-700 font-medium hover:underline"
              >
                how to describe symptoms to an Ayurveda doctor
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm mb-4">
                <HelpCircle size={16} className="text-green-600" />
                <span className="font-semibold">Symptom Tracker FAQ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Frequently asked questions
              </h2>
              <p className="text-gray-600">
                Answers about our online Ayurveda symptom checker in Medavakkam,
                Chennai
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {SYMPTOM_TRACKER_FAQS.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`symptom-faq-${index}`}
                  className="border border-green-100 rounded-2xl px-5 bg-green-50/30 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-green-700 hover:no-underline py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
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
