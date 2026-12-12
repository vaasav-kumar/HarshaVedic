import { Link } from "react-router";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { TiltCard } from "./TiltCard";
import { getAllBlogPosts, getReadingTimeMinutes } from "../config/blogPosts";
import { ds } from "../designSystem";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

const view = { once: true, amount: 0.25 } as const;

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function LatestArticles() {
  const posts = getAllBlogPosts().slice(0, 3);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="articles"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent py-16 sm:py-20 md:py-24"
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          className={ds.sectionIntro}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={view}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className={ds.badge}>
            <BookOpen size={16} className="text-brand" />
            <span className="font-semibold">Ayurveda Health Guides</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className={ds.h2}>
            Latest{" "}
            <span className={ds.h2Accent}>Ayurveda Articles</span>
          </motion.h2>
          <motion.p variants={fadeUp} className={ds.lead}>
            Expert insights on Panchakarma, chronic conditions, and natural
            remedies from Dr. Harsita Devi J.K.
          </motion.p>
        </motion.div>

        <motion.div
          className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger}
        >
          {posts.map((post) => (
            <motion.div key={post.slug} variants={cardIn} className="h-full">
              <TiltCard
                maxTilt={16}
                scale={1.07}
                glowColor="rgba(22, 163, 74, 0.32)"
                className="h-full cursor-pointer rounded-3xl"
              >
                <article className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-border/40 bg-white shadow-[0_12px_32px_-20px_rgba(21,128,61,0.2)] transition-colors duration-300 hover:border-brand/40">
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[5/3]">
                      <ImageWithFallback
                        src={post.heroImage}
                        alt={post.h1}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="border-0 bg-brand/90 text-white hover:bg-brand">
                          {post.category}
                        </Badge>
                      </div>
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                    <div className="flex items-center gap-4 text-xs text-ink-subtle">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {getReadingTimeMinutes(post)} min read
                      </span>
                    </div>
                    <Link to={`/blog/${post.slug}`} className="min-w-0">
                      <h3 className="font-body-heading line-clamp-2 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                        {post.h1}
                      </h3>
                    </Link>
                    <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-brand"
                    >
                      Read article
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 text-center"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={view}
          variants={fadeUp}
        >
          <Link to="/blog" className={`${ds.btnPrimary} group`}>
            <span className={ds.btnShine} aria-hidden />
            View all articles
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
