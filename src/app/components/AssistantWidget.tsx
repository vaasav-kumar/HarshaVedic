import { useEffect, useMemo, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { OPEN_ASSISTANT_EVENT } from "../lib/assistantEvents";
import logoMark from "../../assets/logo.png";

const ASSISTANT_URL = (import.meta.env.VITE_ASSISTANT_URL as string | undefined)?.trim();

/**
 * Floating chat that loads the Render Streamlit assistant in an iframe.
 * Iframe stays mounted when closed so Streamlit session / chat history persist.
 * Hidden entirely when VITE_ASSISTANT_URL is unset.
 */
export function AssistantWidget() {
  const [open, setOpen] = useState(false);

  const iframeSrc = useMemo(() => {
    if (!ASSISTANT_URL) return "";
    try {
      const url = new URL(ASSISTANT_URL);
      url.searchParams.set("embed", "true");
      return url.toString();
    } catch {
      const join = ASSISTANT_URL.includes("?") ? "&" : "?";
      return `${ASSISTANT_URL}${join}embed=true`;
    }
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  if (!ASSISTANT_URL) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[60] md:bottom-6 md:right-6 flex flex-col items-end gap-3 pointer-events-none">
      <div
        className={`pointer-events-auto w-[min(100vw-2rem,380px)] h-[min(72vh,580px)] rounded-2xl overflow-hidden shadow-2xl border border-brand-green/15 bg-white flex flex-col transition-all duration-200 origin-bottom-right md:mb-1 ${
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
            style={{ imageRendering: "auto" }}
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
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-md hover:bg-white/15 shrink-0"
            aria-label="Close assistant"
          >
            <X size={16} />
          </button>
        </div>

        <iframe
          title="Harsha Vedic assistant"
          src={iframeSrc}
          className="w-full flex-1 border-0 bg-[#f7faf5] min-h-0"
          referrerPolicy="no-referrer-when-downgrade"
          allow="clipboard-write"
        />
      </div>

      {/* Mobile-only launcher; desktop uses FloatingCTA "Chat with us" */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto md:hidden h-12 w-12 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform border border-white/20"
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
