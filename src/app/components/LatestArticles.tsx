import { Link } from "react-router";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { getAllBlogPosts, getReadingTimeMinutes } from "../config/blogPosts";
import { ds } from "../designSystem";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function LatestArticles() {
  const posts = getAllBlogPosts().slice(0, 6);

  return (
    <section id="articles" className={ds.sectionAccent}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className={ds.sectionIntro}>
          <div className={ds.badge}>
            <BookOpen size={16} className="text-brand" />
            <span className="font-semibold">Ayurveda Health Guides</span>
          </div>
          <h2 className={ds.h2}>
            Latest{" "}
            <span className={ds.h2Accent}>Ayurveda Articles</span>
          </h2>
          <p className={ds.lead}>
            Expert insights on Panchakarma, chronic conditions, and natural
            remedies from Dr. Harsita Devi J.K.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className={`group flex flex-col overflow-hidden ${ds.panelSolid} transition-all hover:border-brand/40 hover:shadow-[0_20px_44px_-22px_rgba(21,128,61,0.28)]`}
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="relative h-44 overflow-hidden">
                  <ImageWithFallback
                    src={post.heroImage}
                    alt={post.h1}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="border-0 bg-brand/90 text-white hover:bg-brand">
                      {post.category}
                    </Badge>
                  </div>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center gap-4 text-xs text-ink-subtle">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {formatDate(post.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {getReadingTimeMinutes(post)} min read
                  </span>
                </div>
                <Link to={`/blog/${post.slug}`}>
                  <h3 className="font-body-heading mb-2 line-clamp-2 text-base font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                    {post.h1}
                  </h3>
                </Link>
                <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-all hover:gap-2"
                >
                  Read article
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/blog" className={ds.btnPrimary}>
            <span className={ds.btnShine} aria-hidden />
            View all articles
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
