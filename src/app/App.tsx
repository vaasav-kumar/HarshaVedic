import { Routes, Route } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { HomePage } from "./pages/HomePage";
import { ServicePageView } from "./pages/ServicePage";
import { BlogIndexPage } from "./pages/BlogIndexPage";
import { BlogPostPageView } from "./pages/BlogPostPage";
import { TreatmentsIndexPage } from "./pages/TreatmentsIndexPage";
import { SymptomTrackerPage } from "./pages/SymptomTrackerPage";
import { DoctorPage } from "./pages/DoctorPage";
import { ScrollToHash } from "./components/ScrollToHash";
import { AssistantWidget } from "./components/AssistantWidget";
import { SERVICE_PAGES } from "./config/servicePages";
import { BLOG_POSTS } from "./config/blogPosts";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <AssistantWidget />
      <Analytics />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/doctor" element={<DoctorPage />} />
        <Route path="/treatments" element={<TreatmentsIndexPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/symptom-tracker" element={<SymptomTrackerPage />} />
        {BLOG_POSTS.map((post) => (
          <Route
            key={post.slug}
            path={`/blog/${post.slug}`}
            element={<BlogPostPageView slug={post.slug} />}
          />
        ))}
        {SERVICE_PAGES.map((page) => (
          <Route
            key={page.slug}
            path={`/${page.slug}`}
            element={<ServicePageView slug={page.slug} />}
          />
        ))}
      </Routes>
    </>
  );
}
