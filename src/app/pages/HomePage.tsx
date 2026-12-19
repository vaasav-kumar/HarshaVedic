import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { PrakritiAssessment } from "../components/PrakritiAssessment";
import { Services } from "../components/Services";
import { ClinicFacilities } from "../components/ClinicFacilities";
import { Testimonials } from "../components/Testimonials";
import { LatestArticles } from "../components/LatestArticles";
import { FaqSection } from "../components/FaqSection";
import { FaqStructuredData } from "../components/FaqStructuredData";
import { FAQ_ITEMS } from "../config/seo";
import { OnlineConsultation } from "../components/OnlineConsultation";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { SoftSectionEdges } from "../components/SoftSectionEdges";
import { SeoStructuredData } from "../components/SeoStructuredData";
import { SeoHead } from "../components/SeoHead";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SEO_KEYWORDS } from "../config/seo";

/** Single homepage module — fewer HTTP requests than many lazy section chunks. */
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
            <FaqStructuredData path="/" faqs={FAQ_ITEMS} />
<Header />
      <main id="main-content" className="min-w-0">
        <Hero />
        <div className="relative overflow-x-clip bg-gradient-to-b from-surface via-lux-ivory to-brand-mist/40">
          <SoftSectionEdges />
          <About />
          <PrakritiAssessment />
          <Services />
          <ClinicFacilities />
          <Testimonials />
          <LatestArticles />
          <FaqSection />
          <OnlineConsultation />
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
