import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { ScrollToHash } from "./components/ScrollToHash";
import { SERVICE_SLUGS } from "./config/serviceNav";
import { BLOG_SLUGS } from "./config/blogNav";

const AssistantWidget = lazy(() =>
  import("./components/AssistantWidget").then((m) => ({
    default: m.AssistantWidget,
  })),
);

const HomePage = lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const ServicePageView = lazy(() =>
  import("./pages/ServicePage").then((m) => ({ default: m.ServicePageView })),
);
const BlogIndexPage = lazy(() =>
  import("./pages/BlogIndexPage").then((m) => ({ default: m.BlogIndexPage })),
);
const BlogPostPageView = lazy(() =>
  import("./pages/BlogPostPage").then((m) => ({
    default: m.BlogPostPageView,
  })),
);
const TreatmentsIndexPage = lazy(() =>
  import("./pages/TreatmentsIndexPage").then((m) => ({
    default: m.TreatmentsIndexPage,
  })),
);
const SymptomTrackerPage = lazy(() =>
  import("./pages/SymptomTrackerPage").then((m) => ({
    default: m.SymptomTrackerPage,
  })),
);
const DoctorPage = lazy(() =>
  import("./pages/DoctorPage").then((m) => ({ default: m.DoctorPage })),
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center bg-surface text-ink-muted"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Suspense fallback={null}>
        <AssistantWidget />
      </Suspense>
      <Analytics />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/doctor" element={<DoctorPage />} />
          <Route path="/treatments" element={<TreatmentsIndexPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/symptom-tracker" element={<SymptomTrackerPage />} />
          {BLOG_SLUGS.map((slug) => (
            <Route
              key={slug}
              path={`/blog/${slug}`}
              element={<BlogPostPageView slug={slug} />}
            />
          ))}
          {SERVICE_SLUGS.map((slug) => (
            <Route
              key={slug}
              path={`/${slug}`}
              element={<ServicePageView slug={slug} />}
            />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}
