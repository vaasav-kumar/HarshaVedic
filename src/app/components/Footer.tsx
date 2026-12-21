import { Link } from "react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logoIcon from "../../assets/logo-mark.webp";
import {
  BUSINESS,
  FORMATTED_ADDRESS,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LISTING_URL,
  GOOGLE_REVIEW_URL,
} from "../config/seo";
import { SERVICE_NAV } from "../config/serviceNav";
import { BLOG_NAV } from "../config/blogNav";
import { NewTag } from "./NewTag";
import { LazyMapEmbed } from "./LazyMapEmbed";

export function Footer() {
  const featuredArticles = BLOG_NAV.slice(0, 5);

  return (
    <footer id="contact" className="relative overflow-hidden pb-16 md:pb-0">
      <div className="absolute inset-0 bg-gradient-to-b from-lux-night via-[#062818] to-lux-forest" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(198,163,90,0.14)_0%,transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(21,128,61,0.25)_0%,transparent_50%)]" />
      <div className="pointer-events-none absolute -left-[10%] top-1/4 h-72 w-72 rounded-full bg-lux-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-[8%] bottom-1/4 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 py-12 sm:px-6 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4 group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-sm rounded-2xl p-1.5 flex items-center justify-center shadow-xl transform group-hover:rotate-6 transition-transform border border-white/20 shrink-0">
                <img
                  src={logoIcon}
                  alt="Harsha Vedic Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-body-heading font-bold text-xl text-white">
                  Harsha Vedic
                </h3>
                <p className="text-xs text-white/75">
                  Ayurveda Clinic & Wellness Center in Medavakkam, Chennai
                </p>
              </div>
            </div>
            <p className="mb-6 leading-relaxed text-white/80">
              Harsha Vedic brings Kerala Panchakarma, detox therapy, pain
              management, women's health, and stress relief from our Medavakkam
              clinic — serving Tambaram, Pallikaranai, Velachery, Perumbakkam,
              and surrounding areas. Your trusted partner in natural healing and
              holistic wellness.
            </p>
            <a
              href="https://tourist.com/p/130545"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-5 inline-block transition hover:opacity-90"
            >
              <img
                src="https://badge.tourist.com/badge/130545.svg?variant=award&theme=light&msg=discount&lang=en&v=2"
                width={132}
                height={156}
                alt="Tourist Friendly – verified partner on Tourist.com"
                loading="lazy"
                decoding="async"
                className="h-auto w-[132px] max-w-full border-0"
              />
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-11 h-11 bg-white/10 hover:bg-brand backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1={17.5} x2={17.51} y1={6.5} y2={6.5} />
                </svg>
              </a>
              <a
                href={BUSINESS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="w-11 h-11 bg-white/10 hover:bg-brand backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M23.498 6.186a2.997 2.997 0 0 0-2.11-2.12C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.388.52A2.997 2.997 0 0 0 .502 6.186 31.45 31.45 0 0 0 0 12a31.45 31.45 0 0 0 .502 5.814 2.997 2.997 0 0 0 2.11 2.12c1.883.52 9.388.52 9.388.52s7.505 0 9.388-.52a2.997 2.997 0 0 0 2.11-2.12A31.45 31.45 0 0 0 24 12a31.45 31.45 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-11 h-11 bg-white/10 hover:bg-brand backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://wa.me/917904094949"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="w-11 h-11 bg-white/10 hover:bg-brand backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with us on LinkedIn"
                className="w-11 h-11 bg-white/10 hover:bg-brand backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-body-heading mb-4 flex items-center gap-2 text-lg font-bold text-lux-gold-bright">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-lux-gold to-brand" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Home
                </Link>
              </li>
              <li>
                <Link
                  to="/doctor"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Ayurveda Doctor
                </Link>
              </li>
              <li>
                <Link
                  to="/#prakriti"
                  className="inline-flex items-center gap-2 text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Prakriti Test
                  <NewTag variant="inline" />
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Services
                </Link>
              </li>
              <li>
                <Link
                  to="/#clinic"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Our Clinic
                </Link>
              </li>
              <li>
                <Link
                  to="/treatments"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Treatments
                </Link>
              </li>
              <li>
                <Link
                  to="/wellness-programs"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Wellness Programs
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Articles
                </Link>
              </li>
              <li>
                <Link
                  to="/symptom-tracker"
                  className="inline-flex items-center gap-2 text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Symptom Tracker
                  <NewTag variant="inline" />
                </Link>
              </li>
              {featuredArticles.map((post) => (
                <li key={post.slug}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-block text-sm text-white/85 transition hover:pl-2 hover:text-white"
                  >
                    → {post.h1.split(":")[0]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/#faq"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/#consultation"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="inline-block text-white/85 transition hover:pl-2 hover:text-white"
                >
                  → Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-body-heading mb-4 flex items-center gap-2 text-lg font-bold text-lux-gold-bright">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-lux-gold to-brand" />
              Our Services
            </h4>
            <ul className="space-y-3 text-white/85">
              {SERVICE_NAV.map((page) => (
                <li key={page.slug}>
                  <Link
                    to={`/${page.slug}`}
                    className="flex items-center gap-2 text-white/85 transition hover:pl-1 hover:text-white"
                  >
                    <span className="w-1.5 h-1.5 bg-lux-gold rounded-full flex-shrink-0"></span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body-heading mb-4 flex items-center gap-2 text-lg font-bold text-lux-gold-bright">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-lux-gold to-brand" />
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-white/85 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition">
                  <Phone size={18} className="text-white" />
                </div>
                <a
                  href="tel:7904094949"
                  className="pt-2 hover:text-white transition font-semibold"
                >
                  +91-7904094949
                </a>
              </li>
              <li className="flex gap-3 text-white/85 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-white"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <a
                  href="https://wa.me/917904094949"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-2 hover:text-white transition font-semibold"
                >
                  WhatsApp: +91-7904094949
                </a>
              </li>
              <li className="flex gap-3 text-white/85 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition">
                  <Mail size={18} className="text-white" />
                </div>
                <span className="pt-2">harshavedic@gmail.com</span>
              </li>
              <li className="flex gap-3 text-white/85 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition">
                  <Clock size={18} className="text-white" />
                </div>
                <div className="pt-1">
                  <div>Mon - Sat: 10:00 AM - 8:30 PM</div>
                  <div>Sun: Based on prior appointments</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-10 md:mb-12">
          <h4 className="font-body-heading mb-4 flex items-center gap-2 text-lg font-bold text-lux-gold-bright">
            <span className="h-6 w-1 rounded-full bg-gradient-to-b from-lux-gold to-brand" />
            Visit Us
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            <div className="space-y-4">
              <div className="flex gap-3 text-white/85">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-white" />
                </div>
                <div className="pt-1">
                  <p className="font-semibold text-white mb-1">
                    Harsha Vedic Ayurveda Clinic & Wellness Center
                  </p>
                  <p className="leading-relaxed">{FORMATTED_ADDRESS}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    <a
                      href={GOOGLE_MAPS_LISTING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lux-gold-bright hover:text-lux-gold font-medium transition"
                    >
                      View on Google Maps →
                    </a>
                    <a
                      href={GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lux-gold-bright hover:text-lux-gold font-medium transition"
                    >
                      Get Directions →
                    </a>
                    <a
                      href={GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lux-gold-bright hover:text-lux-gold font-medium transition"
                    >
                      Write a review →
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <LazyMapEmbed
              src={GOOGLE_MAPS_EMBED_URL}
              title="Harsha Vedic Ayurveda Clinic location on Google Maps"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl"
            />
          </div>
        </div>

        <div className="border-t border-white/15 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-white/75 text-center md:text-left">
              © 2026 Harsha Vedic Ayurvedic Clinic. All rights reserved.
            </p>
            <p className="text-sm text-white/70 text-center md:text-right">
              Led by{" "}
              <span className="font-semibold text-lux-gold-bright">
                Dr. Harsita Devi J.K.
              </span>{" "}
              — BAMS, DNHE · Reg. No. 2531/A
            </p>
          </div>
          <p className="text-sm mt-4 text-center text-white/70">
            Disclaimer: Results may vary from person to person. Consult with our
            doctor for personalized treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
