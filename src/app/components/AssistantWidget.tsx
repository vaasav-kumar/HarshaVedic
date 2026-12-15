import { FormEvent, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { trackEvent } from "../analytics";
import {
  OPEN_ASSISTANT_EVENT,
  type OpenAssistantDetail,
} from "../lib/assistantEvents";
import logoMark from "../../assets/logo-mark.webp";

type ChatTurn = { role: "user" | "assistant"; content: string };

const WELCOME =
  "Namaste! I can help with Harsha Vedic services, location, hours, and how to book. What would you like to know?";

function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-800 underline underline-offset-2 break-all"
      >
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

/** Native clinic chat widget (POST /api/assistant → Gemini). */
export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatTurn[]>([
    { role: "assistant", content: WELCOME },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const userTurnCount = useRef(0);

  function setOpenTracked(next: boolean, source: string) {
    setOpen((prev) => {
      if (prev === next) return prev;
      trackEvent(next ? "ai_chat_open" : "ai_chat_close", { source });
      return next;
    });
  }

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<OpenAssistantDetail>).detail;
      setOpenTracked(true, detail?.source || "external");
    };
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, busy]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    const history = messages.filter((m) => m.content !== WELCOME || m.role === "user");
    userTurnCount.current += 1;
    const turn = userTurnCount.current;

    trackEvent("ai_chat_message_sent", {
      turn,
      message_length: trimmed.length,
    });

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: history.slice(-6),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        detail?: string;
      };
      if (!res.ok) {
        throw new Error(
          data.detail || data.error || `Request failed (${res.status})`,
        );
      }
      const reply =
        data.reply?.trim() ||
        "Sorry, I could not answer that. Please call +91-7904094949.";
      trackEvent("ai_chat_reply_received", {
        turn,
        reply_length: reply.length,
      });
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      trackEvent("ai_chat_error", {
        turn,
        status: "request_failed",
      });
      setError(msg);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong answering that. Please try again, or call / WhatsApp +91-7904094949.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-[4.75rem] right-4 z-[60] flex flex-col items-end gap-3 pointer-events-none md:bottom-6 md:right-6">
      <div
        className={`pointer-events-auto w-[min(100vw-2rem,380px)] h-[min(72vh,580px)] rounded-2xl overflow-hidden shadow-2xl border border-brand-green/15 bg-[#f7faf5] flex flex-col transition-all duration-200 origin-bottom-right ${
          open
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-2 pointer-events-none invisible absolute"
        }`}
        aria-hidden={!open}
      >
        <div className="shrink-0 flex items-center gap-3 px-3 py-2.5 bg-[#1f5c32] text-white">
          <img
            src={logoMark}
            alt="Harsha Vedic"
            width={80}
            height={75}
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-1 shadow-sm"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-tight truncate">
              Harsha Vedic
            </p>
            <p className="text-[11px] text-white/75 leading-tight truncate">
              Clinic assistant · not medical advice
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpenTracked(false, "header_close")}
            className="p-1.5 rounded-md hover:bg-white/15 shrink-0"
            aria-label="Close assistant"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-3">
          {messages.map((m, i) => (
            <div
              key={`${m.role}-${i}`}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-[#1f5c32] text-white rounded-br-md"
                    : "bg-white text-foreground border border-brand-green/10 rounded-bl-md shadow-sm"
                }`}
              >
                {linkify(m.content)}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground px-1">
              <Loader2 size={14} className="animate-spin" />
              Looking that up…
            </div>
          )}
          {error && (
            <p className="text-[11px] text-amber-800/90 px-1" role="status">
              {error}
            </p>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={onSubmit}
          className="shrink-0 border-t border-brand-green/10 bg-white p-2.5 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about treatments, booking, hours…"
            disabled={busy}
            className="flex-1 min-w-0 rounded-xl border border-brand-green/20 bg-[#f7faf5] px-3 py-2 text-sm outline-none focus:border-brand-green/50 disabled:opacity-60"
            aria-label="Message"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="h-10 w-10 rounded-xl bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center disabled:opacity-50 shrink-0"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </form>
      </div>

      <button
        type="button"
        onClick={() => setOpenTracked(!open, "mobile_fab")}
        className="pointer-events-auto md:hidden h-12 w-12 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform border border-white/20"
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
