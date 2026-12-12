import { ImageWithFallback } from "./figma/ImageWithFallback";
import Doctor from "../../assets/doctor-harsita-devi.webp";
import logoIcon from "../../assets/logo-mark.webp";
import { BUSINESS, DOCTOR_CREDENTIALS } from "../config/seo";

const CARD_STATS = [
  { label: "Role", value: "Founder" },
  { label: "Degrees", value: "BAMS, DNHE" },
  { label: "Specialization", value: "Panchakarma" },
  { label: "Clinic", value: "Chennai" },
] as const;

export function DoctorIdCard() {
  return (
    <div className="relative mx-auto flex w-full max-w-[22rem] flex-col items-center pt-2 sm:max-w-sm">
      {/* Soft glow stage behind the hanging glass card */}
      <div
        aria-hidden
        className="absolute inset-x-4 bottom-4 top-10 rounded-[2.5rem] bg-gradient-to-b from-emerald-200/40 via-amber-100/30 to-transparent blur-md"
      />

      <div className="animate-hang-swing relative z-10 flex w-full flex-col items-center">
        {/* Lanyard cord */}
        <div
          aria-hidden
          className="h-10 w-[3px] rounded-full bg-gradient-to-b from-neutral-800 to-neutral-600 shadow-sm sm:h-12"
        />

        {/* Metal clip */}
        <div
          aria-hidden
          className="-mb-2 flex h-5 w-7 items-end justify-center rounded-sm bg-gradient-to-b from-neutral-400 to-neutral-500 shadow-md"
        >
          <div className="mb-0.5 h-2 w-3 rounded-[1px] bg-neutral-300/90" />
        </div>

        <article
          className="relative w-full overflow-hidden rounded-[1.35rem] border border-white/50 bg-white/35 px-4 pb-4 pt-5 shadow-[0_28px_50px_-18px_rgba(15,23,42,0.35)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/25 sm:rounded-[1.6rem] sm:px-5 sm:pb-5 sm:pt-6"
          aria-label={`${BUSINESS.doctor}, Founder & Ayurveda Physician`}
        >
          {/* Glass sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/50 via-white/10 to-emerald-100/20"
          />

          {/* Slot / hole */}
          <div
            aria-hidden
            className="absolute left-1/2 top-2.5 z-10 h-2 w-9 -translate-x-1/2 rounded-full bg-white/50 shadow-inner ring-1 ring-white/60 sm:top-3 sm:h-2.5 sm:w-10"
          />

          {/* Top meta row */}
          <div className="relative z-10 mb-3 mt-2 flex items-center justify-between gap-2 px-0.5 sm:mb-4">
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase sm:text-xs">
              Harsha Vedic
            </p>
            <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-[0.12em] text-emerald-700 uppercase sm:text-xs">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.25)]"
              />
              Available
            </p>
          </div>

          {/* Photo frame */}
          <div className="relative z-10 mb-4 overflow-hidden rounded-2xl bg-[#f5d76e]/95 p-1.5 ring-1 ring-white/40 sm:mb-5 sm:rounded-[1.25rem] sm:p-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f5d76e] sm:rounded-[0.9rem]">
              <ImageWithFallback
                src={Doctor}
                alt={`${BUSINESS.doctor}, Founder & Ayurveda Physician at Harsha Vedic`}
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white/90 shadow-lg ring-2 ring-white/70 backdrop-blur-md sm:top-4 sm:right-4 sm:h-10 sm:w-10">
              <img
                src={logoIcon}
                alt="Harsha Vedic"
                className="h-full w-full object-cover"
              />
            </span>
          </div>

          {/* Identity */}
          <div className="relative z-10 mb-4 space-y-1 sm:mb-5">
            <h3 className="text-xl font-bold tracking-tight text-[#0f2744] sm:text-2xl">
              {BUSINESS.doctor}
            </h3>
            <p className="text-sm text-neutral-600 sm:text-[0.95rem]">
              Founder &amp; Ayurveda Physician
            </p>
          </div>

          {/* Stats grid */}
          <div className="relative z-10 mb-4 grid grid-cols-2 gap-2 sm:mb-5 sm:gap-2.5">
            {CARD_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/50 bg-white/40 px-3 py-2.5 backdrop-blur-md sm:rounded-2xl sm:px-3.5 sm:py-3"
              >
                <p className="mb-0.5 text-[0.6rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                  {stat.label}
                </p>
                <p className="text-sm font-bold text-[#0f2744] sm:text-[0.95rem]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Animated ECG heartbeat — varied complexes, slow scroll */}
          <div
            aria-hidden
            className="relative z-10 h-9 overflow-hidden rounded-lg bg-emerald-950/5 ring-1 ring-emerald-900/10 sm:h-10"
          >
            <svg
              viewBox="0 0 480 40"
              className="h-full w-[200%] max-w-none animate-ecg-scroll text-emerald-700"
              preserveAspectRatio="none"
            >
              {/* Two copies of a long varied strip — seamless loop at -50% */}
              {[0, 240].map((offset) => (
                <path
                  key={offset}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  transform={`translate(${offset} 0)`}
                  d={
                    // Baseline + 5 distinct beat shapes across 240 units
                    "M0 22 " +
                    // 1 — classic strong QRS
                    "H14 L18 22 L21 8 L24 34 L27 14 L30 22 " +
                    "H48 " +
                    // 2 — softer / wider beat
                    "L52 22 L56 12 L60 30 L64 16 L68 22 " +
                    "H92 " +
                    // 3 — double blip then QRS
                    "L96 22 L99 18 L102 22 L105 18 L108 22 " +
                    "L112 22 L115 6 L118 36 L121 12 L124 22 " +
                    "H148 " +
                    // 4 — tall sharp spike
                    "L152 22 L155 22 L157 4 L160 38 L163 10 L166 22 " +
                    "H188 " +
                    // 5 — gentle rolling beat
                    "L192 22 L196 16 L200 28 L204 18 L208 22 " +
                    "H228 L232 22 L235 10 L238 32 L240 22"
                  }
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/55 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white/40 to-transparent" />
          </div>
          <p className="relative z-10 mt-1.5 text-center text-[0.55rem] tracking-[0.2em] text-neutral-500 uppercase">
            Reg. {DOCTOR_CREDENTIALS.registrationNumber}
          </p>
        </article>
      </div>
    </div>
  );
}
