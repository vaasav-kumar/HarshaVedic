import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logoIcon from "../../assets/logo-mark.webp";
import { trackEvent } from "../analytics";
import { BUSINESS } from "../config/seo";
import { SERVICE_NAV } from "../config/serviceNav";
import { NewTag } from "./NewTag";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  const [isMobileTreatmentsOpen, setIsMobileTreatmentsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [onDark, setOnDark] = useState(isHome);
  const treatmentsRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  // Lock body scroll while mobile menu is open — avoids scroll-triggered close flash
  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileTreatmentsOpen(false);
    setIsTreatmentsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        treatmentsRef.current &&
        !treatmentsRef.current.contains(event.target as Node)
      ) {
        setIsTreatmentsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let raf = 0;
    let lastOnDark = onDark;

    const syncTheme = () => {
      let next = false;
      if (isHome) {
        const hero = document.getElementById("home");
        next = hero
          ? hero.getBoundingClientRect().bottom > 96
          : window.scrollY < 80;
      }
      if (next !== lastOnDark) {
        lastOnDark = next;
        setOnDark(next);
      }
    };

    const applyScroll = () => {
      raf = 0;
      // Keep header put while mobile menu is open
      if (menuOpenRef.current) return;

      const y = Math.max(0, window.scrollY);
      const delta = y - lastScrollY.current;
      const nearTop = y < 48;

      if (nearTop) {
        setIsHeaderVisible(true);
      } else if (delta > 8) {
        setIsHeaderVisible(false);
        setIsTreatmentsOpen(false);
      } else if (delta < -8) {
        setIsHeaderVisible(true);
      }

      lastScrollY.current = y;
      syncTheme();
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(applyScroll);
    };

    syncTheme();
    applyScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncTheme);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncTheme);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- theme baseline only on route
  }, [isHome, location.pathname]);

  const goToSection = (id: string) => {
    setIsMenuOpen(false);
    setIsMobileTreatmentsOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen((open) => {
      if (open) setIsMobileTreatmentsOpen(false);
      return !open;
    });
  };

  const navLinkClass = onDark
    ? "cursor-pointer text-lux-ivory/90 hover:text-lux-gold-bright transition-colors font-medium text-sm whitespace-nowrap"
    : "cursor-pointer text-gray-700 hover:text-green-800 transition-colors font-medium text-sm whitespace-nowrap";
  const mobileLinkClass = onDark
    ? "cursor-pointer text-lux-ivory hover:text-lux-gold-bright transition-colors text-left py-2.5"
    : "cursor-pointer text-gray-700 hover:text-green-700 transition-colors text-left py-2.5";
  const mobileSubLinkClass = onDark
    ? "cursor-pointer text-lux-mist hover:text-lux-gold-bright transition-colors text-left py-1.5 text-sm"
    : "cursor-pointer text-gray-600 hover:text-green-700 transition-colors text-left py-1.5 text-sm";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-[opacity,transform] duration-300 ease-out ${
        isHeaderVisible || isMenuOpen
          ? "opacity-100 translate-y-0"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
      aria-hidden={!isHeaderVisible && !isMenuOpen}
    >
      <div
        className={`pointer-events-auto mx-auto max-w-7xl px-3 sm:px-4 pt-3 sm:pt-4 ${
          isHeaderVisible || isMenuOpen ? "" : "pointer-events-none"
        }`}
      >
        {/* Top bar stays a pill — never morphs into the menu panel */}
        <div
          className={`relative flex items-center justify-between gap-3 rounded-full px-3 py-2.5 sm:px-4 sm:py-3 ${
            onDark
              ? "border border-white/30 bg-white/12 shadow-[0_8px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/10"
              : "border border-white/60 bg-white/80 shadow-[0_8px_32px_rgba(22,101,52,0.12)] backdrop-blur-xl"
          }`}
        >
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0"
              onClick={() => {
                if (isHome) {
                  goToSection("home");
                }
              }}
            >
              <img
                src={logoIcon}
                alt="Harsha Vedic Logo"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shadow-sm"
                width={40}
                height={40}
                decoding="async"
              />
              <span
                className={`font-body-heading font-bold text-base sm:text-lg leading-tight ${
                  onDark ? "text-lux-ivory" : "text-green-900"
                }`}
              >
                Harsha Vedic
              </span>
            </Link>

            {/* Desktop Navigation — centered */}
            <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-5 flex-1 min-w-0">
              <button
                onClick={() => goToSection("home")}
                className={navLinkClass}
              >
                Home
              </button>
              <Link
                to="/doctor"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <button
                onClick={() => goToSection("prakriti")}
                className={`${navLinkClass} relative`}
              >
                <NewTag />
                Prakriti Test
              </button>
              <button
                onClick={() => goToSection("services")}
                className={navLinkClass}
              >
                Services
              </button>
              <div className="relative" ref={treatmentsRef}>
                <button
                  onClick={() => setIsTreatmentsOpen(!isTreatmentsOpen)}
                  className={`${navLinkClass} inline-flex items-center gap-1`}
                  aria-expanded={isTreatmentsOpen}
                  aria-haspopup="true"
                >
                  Treatments
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${isTreatmentsOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isTreatmentsOpen && (
                  <div className="absolute top-full left-1/2 z-50 mt-3 max-h-96 w-72 -translate-x-1/2 overflow-y-auto rounded-2xl border border-white/60 bg-white/95 py-2 shadow-xl">
                    <Link
                      to="/treatments"
                      className="block cursor-pointer px-4 py-2 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50/80"
                      onClick={() => setIsTreatmentsOpen(false)}
                    >
                      All Treatments
                    </Link>
                    <div className="my-1 border-t border-green-100/80" />
                    {SERVICE_NAV.map((page) => (
                      <Link
                        key={page.slug}
                        to={`/${page.slug}`}
                        className="block cursor-pointer px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-green-50/80 hover:text-green-700"
                        onClick={() => setIsTreatmentsOpen(false)}
                      >
                        {page.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                to="/blog"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Articles
              </Link>
              <Link
                to="/symptom-tracker"
                className={`${navLinkClass} relative`}
              >
                <NewTag />
                Symptom Tracker
              </Link>
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <a
                href={BUSINESS.phoneTel}
                onClick={() =>
                  trackEvent("cta_click", { action: "call", source: "header" })
                }
                className={`hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors sm:flex ${
                  onDark
                    ? "border border-white/35 bg-white/15 text-white hover:bg-white/25"
                    : "border border-white/60 bg-white/50 text-green-800 hover:bg-white/70"
                }`}
              >
                <Phone size={15} />
                <span className="font-semibold">7904094949</span>
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                onClick={() =>
                  trackEvent("cta_click", {
                    action: "whatsapp",
                    source: "header",
                  })
                }
                className="flex items-center gap-1.5 rounded-full bg-[#128C7E] px-2.5 py-1.5 text-sm text-white transition-colors hover:bg-[#0f7a6e] sm:px-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={15}
                  height={15}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="hidden font-semibold md:inline">WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={toggleMenu}
                className={`cursor-pointer rounded-full p-1.5 transition-colors lg:hidden ${
                  onDark
                    ? "text-lux-ivory hover:bg-white/10"
                    : "text-gray-700 hover:bg-white/40"
                }`}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
        </div>

        {isMenuOpen ? (
          <nav
            id="mobile-nav"
            className={`mt-2 max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain rounded-2xl px-4 py-3 lg:hidden ${
              onDark
                ? "border border-white/25 bg-lux-night/95 text-lux-ivory shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                : "border border-white/70 bg-white/95 text-gray-800 shadow-[0_16px_40px_rgba(22,101,52,0.14)]"
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => goToSection("home")}
                className={mobileLinkClass}
              >
                Home
              </button>
              <Link
                to="/doctor"
                className={mobileLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <button
                type="button"
                onClick={() => goToSection("prakriti")}
                className={`${mobileLinkClass} inline-flex w-fit items-center gap-2`}
              >
                Prakriti Test
                <NewTag variant="inline" />
              </button>
              <button
                type="button"
                onClick={() => goToSection("services")}
                className={mobileLinkClass}
              >
                Services
              </button>
              <button
                type="button"
                onClick={() =>
                  setIsMobileTreatmentsOpen(!isMobileTreatmentsOpen)
                }
                className={`${mobileLinkClass} flex items-center justify-between`}
                aria-expanded={isMobileTreatmentsOpen}
              >
                Treatments
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${isMobileTreatmentsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isMobileTreatmentsOpen ? (
                <div className="flex flex-col gap-0.5 pb-2 pl-4">
                  <Link
                    to="/treatments"
                    className={`${mobileSubLinkClass} font-medium`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    All Treatments
                  </Link>
                  {SERVICE_NAV.map((page) => (
                    <Link
                      key={page.slug}
                      to={`/${page.slug}`}
                      className={mobileSubLinkClass}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {page.label}
                    </Link>
                  ))}
                </div>
              ) : null}
              <Link
                to="/blog"
                className={mobileLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Articles
              </Link>
              <Link
                to="/symptom-tracker"
                className={`${mobileLinkClass} inline-flex w-fit items-center gap-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Symptom Tracker
                <NewTag variant="inline" />
              </Link>

              <div
                className={`mt-1 flex flex-col gap-1 border-t pt-2 ${
                  onDark ? "border-lux-gold/20" : "border-white/40"
                }`}
              >
                <a
                  href={BUSINESS.phoneTel}
                  className={`flex items-center gap-2 py-2 ${
                    onDark ? "text-lux-gold-bright" : "text-green-700"
                  }`}
                >
                  <Phone size={18} />
                  <span className="font-semibold">7904094949</span>
                </a>
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2 text-[#0f7a6e]"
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
                  <span className="font-semibold">WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
