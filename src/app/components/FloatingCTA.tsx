import { useEffect, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { trackEvent } from "../analytics";
import { BUSINESS } from "../config/seo";
import { openAssistantWidget } from "../lib/assistantEvents";

function trackCta(action: "whatsapp" | "call" | "book" | "chat", source: string) {
  trackEvent("cta_click", { action, source });
}

/** Sticky contact CTAs — mobile bar always on; desktop stack after scroll. */
export function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openChatOrBook = (source: string) => {
    trackCta("chat", source);
    openAssistantWidget(source);
  };

  return (
    <>
      {/* Mobile — always-visible Call + WhatsApp (GBP traffic is mostly mobile) */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 flex md:hidden border-t border-brand-border/80 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_32px_rgba(6,40,24,0.14)] backdrop-blur-xl"
        role="navigation"
        aria-label="Quick contact"
      >
        <a
          href={BUSINESS.phoneTel}
          onClick={() => trackCta("call", "mobile_bar")}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-brand active:bg-brand-mist"
        >
          <Phone size={18} aria-hidden />
          <span className="font-body-heading text-[11px] font-semibold">
            Call
          </span>
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackCta("whatsapp", "mobile_bar")}
          className="flex flex-[1.35] flex-col items-center justify-center gap-0.5 bg-[#128C7E] py-2.5 text-white active:bg-[#0f7a6e]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="font-body-heading text-[11px] font-semibold">
            WhatsApp
          </span>
        </a>
        <button
          type="button"
          onClick={() => {
            trackCta("book", "mobile_bar");
            document
              .getElementById("consultation")
              ?.scrollIntoView({ behavior: "smooth" });
            if (!document.getElementById("consultation")) {
              window.location.href = "/#consultation";
            }
          }}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 bg-lux-gold py-2.5 text-lux-night active:bg-lux-gold-bright"
        >
          <MessageCircle size={18} aria-hidden />
          <span className="font-body-heading text-[11px] font-semibold">
            Book
          </span>
        </button>
      </div>

      {/* Desktop stack */}
      {visible ? (
        collapsed ? (
          <div className="fixed bottom-6 right-6 z-50 hidden md:block">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-lux-gold text-lux-night shadow-[0_16px_40px_-12px_rgba(198,163,90,0.65)] opacity-80 transition-all hover:scale-105 hover:bg-lux-gold-bright hover:opacity-100"
              aria-label="Open contact shortcuts"
              title="Open contact shortcuts"
            >
              <MessageCircle size={24} />
            </button>
          </div>
        ) : (
          <div className="fixed bottom-6 right-6 z-50 hidden animate-slide-up flex-col items-end gap-2 md:flex">
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brand-border bg-surface-elevated text-ink-subtle shadow-md backdrop-blur-sm transition-colors hover:border-brand/40 hover:text-brand"
              aria-label="Minimize contact shortcuts"
            >
              <X size={14} />
            </button>

            <button
              type="button"
              onClick={() => openChatOrBook("floating_cta")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-lux-gold px-5 py-3.5 font-body-heading text-base font-semibold text-lux-night shadow-[0_16px_40px_-12px_rgba(198,163,90,0.65)] transition-colors hover:bg-lux-gold-bright"
            >
              <MessageCircle size={20} />
              Chat with us
            </button>

            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackCta("call", "floating_cta")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-brand-border bg-white px-4 py-2.5 font-body-heading text-sm font-semibold text-brand shadow-md transition-colors hover:border-brand/50 hover:bg-brand-mist"
            >
              <Phone size={16} />
              7904094949
            </a>

            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("whatsapp", "floating_cta")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#128C7E] px-4 py-2.5 font-body-heading text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0f7a6e]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        )
      ) : null}
    </>
  );
}
