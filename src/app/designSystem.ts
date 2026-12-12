/**
 * Shared home-page design system composition classes.
 * Prefer these over ad-hoc green-/gray- utilities for section chrome.
 * Hero keeps its own cinematic lux treatment.
 */

/** Full-viewport section shell — equal scroll beats, content vertically centered */
const sectionShell =
  "relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden py-16 sm:py-20 md:py-24";

export const ds = {
  sectionShell,

  /**
   * Distinct light-theme backgrounds (design tokens only).
   * Alternate these so each scroll step reads as a new surface.
   */
  sectionSurface: `${sectionShell} bg-surface`,
  sectionMist: `${sectionShell} bg-brand-mist`,
  sectionSoft: `${sectionShell} bg-brand-soft/50`,
  sectionAccent: `${sectionShell} bg-accent-mist`,
  sectionIvory: `${sectionShell} bg-lux-ivory`,
  sectionBlendCool: `${sectionShell} bg-gradient-to-br from-brand-mist via-surface to-brand-soft/40`,
  sectionBlendWarm: `${sectionShell} bg-gradient-to-br from-accent-mist via-lux-ivory to-brand-mist/70`,
  sectionBlendForest: `${sectionShell} bg-gradient-to-b from-surface via-brand-mist to-accent-mist/80`,

  /** @deprecated Prefer named section* backgrounds above */
  section: `${sectionShell} bg-surface`,
  sectionAlt: `${sectionShell} bg-gradient-to-br from-brand-mist via-surface to-accent-mist/50`,

  badge:
    "mb-4 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-mist px-4 py-2 text-sm font-semibold text-brand-ink shadow-sm [&_svg]:shrink-0 [&_svg]:text-brand",
  badgeAccent:
    "mb-4 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-mist px-4 py-2 text-sm font-semibold text-accent-strong shadow-sm [&_svg]:shrink-0 [&_svg]:text-accent-strong",
  /** Section title — same size on every home section */
  h2: "mb-4 pe-[0.14em] text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl",
  h2Accent:
    "inline-block bg-gradient-to-r from-brand to-brand-deep bg-clip-text pe-[0.18em] pb-[0.08em] text-transparent",
  /** In-section subtitle (e.g. treatments grid) — one step below h2 */
  h3: "mb-3 pe-[0.12em] text-2xl font-bold leading-tight text-ink sm:text-3xl",
  /** Section supporting copy — same size everywhere */
  lead: "mx-auto max-w-3xl px-2 text-base leading-relaxed text-ink-muted md:text-lg",
  sectionIntro: "mb-10 text-center md:mb-14",
  panel:
    "rounded-3xl border border-brand-border/50 bg-white/75 shadow-[0_16px_40px_-24px_rgba(21,128,61,0.28)] backdrop-blur-xl",
  panelSolid:
    "rounded-3xl border border-brand-border/40 bg-white shadow-[0_16px_40px_-24px_rgba(21,128,61,0.22)]",
  iconBrand:
    "flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand to-brand-strong text-white shadow-md",
  iconAccent:
    "flex items-center justify-center rounded-2xl bg-gradient-to-r from-accent to-accent-strong text-white shadow-md",
  /** Matches Hero "Reserve a consultation" — gold fill, brighten + shine sweep on hover */
  btnPrimary:
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-lux-gold px-9 py-4 text-base font-semibold text-lux-night shadow-[0_20px_50px_-16px_rgba(198,163,90,0.75)] transition-colors hover:bg-lux-gold-bright disabled:pointer-events-none disabled:opacity-50",
  btnShine:
    "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full",
  btnOutline:
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-brand bg-transparent px-9 py-4 text-base font-semibold text-brand transition-colors hover:bg-brand hover:text-white",
  linkCard:
    "group flex items-center justify-between rounded-2xl border border-brand-border/50 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all hover:border-brand/40 hover:shadow-lg",
} as const;
