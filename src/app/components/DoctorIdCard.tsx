import { ImageWithFallback } from "./figma/ImageWithFallback";
import Doctor from "../../assets/doctor-harsita-devi.webp";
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
      {/* Soft stage behind the hanging card */}
      <div
        aria-hidden
        className="absolute inset-x-4 bottom-4 top-10 rounded-[2.5rem] bg-gradient-to-b from-amber-100/80 via-green-50/60 to-transparent blur-sm"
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
          className="relative w-full rounded-[1.35rem] border border-neutral-200/80 bg-white px-4 pb-4 pt-5 shadow-[0_28px_50px_-18px_rgba(15,23,42,0.45)] sm:rounded-[1.6rem] sm:px-5 sm:pb-5 sm:pt-6"
          aria-label={`${BUSINESS.doctor}, Founder & Ayurveda Physician`}
        >
          {/* Slot / hole */}
          <div
            aria-hidden
            className="absolute left-1/2 top-2.5 h-2 w-9 -translate-x-1/2 rounded-full bg-neutral-200 shadow-inner sm:top-3 sm:h-2.5 sm:w-10"
          />

          {/* Top meta row */}
          <div className="mb-3 mt-2 flex items-center justify-between gap-2 px-0.5 sm:mb-4">
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-neutral-400 uppercase sm:text-xs">
              Harsha Vedic
            </p>
            <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-[0.12em] text-emerald-600 uppercase sm:text-xs">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]"
              />
              Available
            </p>
          </div>

          {/* Photo frame */}
          <div className="relative mb-4 overflow-hidden rounded-2xl bg-[#f5d76e] p-1.5 sm:mb-5 sm:rounded-[1.25rem] sm:p-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f5d76e] sm:rounded-[0.9rem]">
              <ImageWithFallback
                src={Doctor}
                alt={`${BUSINESS.doctor}, Founder & Ayurveda Physician at Harsha Vedic`}
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <span className="absolute top-3 right-3 rounded-md bg-[#0f2744] px-2 py-1 text-[0.6rem] font-bold tracking-[0.16em] text-white uppercase shadow-lg sm:top-4 sm:right-4 sm:px-2.5 sm:text-[0.65rem]">
              BAMS
            </span>
          </div>

          {/* Identity */}
          <div className="mb-4 space-y-1 sm:mb-5">
            <h3 className="text-xl font-bold tracking-tight text-[#0f2744] sm:text-2xl">
              {BUSINESS.doctor}
            </h3>
            <p className="text-sm text-neutral-500 sm:text-[0.95rem]">
              Founder &amp; Ayurveda Physician
            </p>
          </div>

          {/* Stats grid */}
          <div className="mb-4 grid grid-cols-2 gap-2 sm:mb-5 sm:gap-2.5">
            {CARD_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-neutral-50 px-3 py-2.5 ring-1 ring-neutral-100 sm:rounded-2xl sm:px-3.5 sm:py-3"
              >
                <p className="mb-0.5 text-[0.6rem] font-semibold tracking-[0.14em] text-neutral-400 uppercase">
                  {stat.label}
                </p>
                <p className="text-sm font-bold text-[#0f2744] sm:text-[0.95rem]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Barcode footer */}
          <div
            aria-hidden
            className="flex h-8 items-end justify-between gap-px px-1 opacity-90 sm:h-9"
          >
            {Array.from({ length: 42 }, (_, i) => {
              const tall = [0, 1, 4, 7, 11, 14, 18, 22, 25, 29, 33, 36, 39, 41].includes(
                i,
              );
              const mid = i % 3 === 0;
              return (
                <span
                  key={i}
                  className="flex-1 rounded-[1px] bg-[#0f2744]"
                  style={{
                    height: tall ? "100%" : mid ? "72%" : "48%",
                  }}
                />
              );
            })}
          </div>
          <p className="mt-1.5 text-center text-[0.55rem] tracking-[0.2em] text-neutral-400 uppercase">
            Reg. {DOCTOR_CREDENTIALS.registrationNumber}
          </p>
        </article>
      </div>
    </div>
  );
}
