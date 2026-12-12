import { lazy, Suspense } from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { SoftSectionEdges } from "../components/SoftSectionEdges";
import { SeoStructuredData } from "../components/SeoStructuredData";
import { SeoHead } from "../components/SeoHead";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SEO_KEYWORDS } from "../config/seo";

/** Heavier below-fold sections — keep request count down by not splitting every block. */
const PrakritiAssessment = lazy(() =>
  import("../components/PrakritiAssessment").then((m) => ({
    default: m.PrakritiAssessment,
  })),
);
const Services = lazy(() =>
  import("../components/Services").then((m) => ({ default: m.Services })),
);
const ClinicFacilities = lazy(() =>
  import("../components/ClinicFacilities").then((m) => ({
    default: m.ClinicFacilities,
  })),
);
const Testimonials = lazy(() =>
  import("../components/Testimonials").then((m) => ({
    default: m.Testimonials,
  })),
);
const LatestArticles = lazy(() =>
  import("../components/LatestArticles").then((m) => ({
    default: m.LatestArticles,
  })),
);
const FaqSection = lazy(() =>
  import("../components/FaqSection").then((m) => ({ default: m.FaqSection })),
);
const OnlineConsultation = lazy(() =>
  import("../components/OnlineConsultation").then((m) => ({
    default: m.OnlineConsultation,
  })),
);
const Footer = lazy(() =>
  import("../components/Footer").then((m) => ({ default: m.Footer })),
);
const FloatingCTA = lazy(() =>
  import("../components/FloatingCTA").then((m) => ({
    default: m.FloatingCTA,
  })),
);

export function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-surface">
      <SeoHead
        title={DEFAULT_TITLE}
        description={DEFAULT_DESCRIPTION}
        keywords={SEO_KEYWORDS}
        path="/"
      />
      <SeoStructuredData />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="min-w-0">
        <Hero />
        <div className="relative overflow-x-clip bg-gradient-to-b from-surface via-lux-ivory to-brand-mist/40">
          <SoftSectionEdges />
          <About />
          <Suspense fallback={null}>
            <PrakritiAssessment />
            <Services />
            <ClinicFacilities />
            <Testimonials />
            <LatestArticles />
            <FaqSection />
            <OnlineConsultation />
          </Suspense>
        </div>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <FloatingCTA />
      </Suspense>
    </div>
  );
}
