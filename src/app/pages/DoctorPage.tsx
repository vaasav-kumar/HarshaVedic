import { Link } from "react-router";
import {
  ArrowRight,
  Award,
  CheckCircle,
  GraduationCap,
  HelpCircle,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { OnlineConsultation } from "../components/OnlineConsultation";
import { SeoHead } from "../components/SeoHead";
import { DoctorStructuredData } from "../components/DoctorStructuredData";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  BUSINESS,
  DOCTOR_CREDENTIALS,
  FORMATTED_ADDRESS,
  SITE_NAME,
} from "../config/seo";
import { DOCTOR_PAGE } from "../config/doctorPage";
import Doctor from "../../assets/doctor-harsita-consultation.webp";

export function DoctorPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <SeoHead
        title={DOCTOR_PAGE.title}
        description={DOCTOR_PAGE.metaDescription}
        keywords={DOCTOR_PAGE.keywords}
        path={DOCTOR_PAGE.path}
      />
      <DoctorStructuredData />
      <Header />
      <main id="main-content" className="min-w-0">
        <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-amber-50 to-green-100" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-gray-600">
                <li>
                  <Link to="/" className="hover:text-green-700 transition">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-green-700 font-medium">{DOCTOR_PAGE.h1}</li>
              </ol>
            </nav>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm text-green-800 rounded-full text-sm shadow-lg border border-green-200">
                  <Sparkles size={16} className="text-green-600" />
                  <span className="font-semibold">
                    Ayurveda Physician · Medavakkam
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  {DOCTOR_PAGE.h1}
                </h1>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  {DOCTOR_PAGE.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg"
                  >
                    <a href="#consultation">
                      Book Consultation
                      <ArrowRight className="ml-2" size={18} />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-green-600 text-green-700"
                  >
                    <a href={BUSINESS.phoneTel}>
                      <Phone className="mr-2" size={18} />
                      Call {BUSINESS.phone.replace("+91-", "")}
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-md rounded-2xl overflow-hidden shadow-2xl aspect-[3/4]">
                <ImageWithFallback
                  src={Doctor}
                  alt={`${BUSINESS.doctor}, Ayurveda doctor in Medavakkam at Harsha Vedic`}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                About {BUSINESS.doctor}
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {DOCTOR_PAGE.overview}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-gradient-to-br from-green-50 to-amber-50">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Qualifications & Registration
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm flex gap-3">
                <GraduationCap
                  className="text-green-600 flex-shrink-0 mt-0.5"
                  size={22}
                />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Degrees</p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    {DOCTOR_CREDENTIALS.degrees.map((degree) => (
                      <li key={degree.name}>
                        <span className="font-medium">{degree.name}</span> —{" "}
                        {degree.fullName}
                        {"note" in degree && degree.note
                          ? ` (${degree.note})`
                          : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm flex gap-3">
                <Award
                  className="text-green-600 flex-shrink-0 mt-0.5"
                  size={22}
                />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">
                    Education & registration
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {DOCTOR_CREDENTIALS.college} ({DOCTOR_CREDENTIALS.years})
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed mt-2">
                    {DOCTOR_CREDENTIALS.registrationBody} — Reg. No.{" "}
                    {DOCTOR_CREDENTIALS.registrationNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Consultation Approach
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {DOCTOR_PAGE.approach.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-green-50/60 border border-green-100 p-4 rounded-xl shadow-sm"
                >
                  <CheckCircle
                    className="text-green-600 flex-shrink-0 mt-0.5"
                    size={20}
                  />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-gradient-to-br from-green-50 to-amber-50">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Areas of Care
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore treatments planned with your Ayurveda doctor in
                Medavakkam
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {DOCTOR_PAGE.focusAreas.map((area) => (
                <Card
                  key={area.name}
                  className="border-green-100 hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-green-800">
                      <Link
                        to={area.href}
                        className="hover:underline underline-offset-2"
                      >
                        {area.name}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {area.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Why Consult at {SITE_NAME}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {DOCTOR_PAGE.whyChoose.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-green-50/60 border border-green-100 p-4 rounded-xl shadow-sm"
                >
                  <CheckCircle
                    className="text-green-600 flex-shrink-0 mt-0.5"
                    size={20}
                  />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-gray-600 flex items-center justify-center gap-2 flex-wrap">
              <MapPin size={18} className="text-green-700" />
              {FORMATTED_ADDRESS}
            </p>
          </div>
        </section>

        <section
          className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden"
          aria-labelledby="doctor-faq-heading"
        >
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm mb-4 shadow-md">
                <HelpCircle size={16} className="text-green-600" />
                <span className="font-semibold">Common Questions</span>
              </div>
              <h2
                id="doctor-faq-heading"
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              >
                Frequently Asked{" "}
                <span className="inline-block bg-gradient-to-r from-green-600 to-green-800 bg-clip-text pe-[0.18em] pb-[0.08em] text-transparent">
                  Questions
                </span>
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {DOCTOR_PAGE.faq.map((item, i) => (
                  <AccordionItem
                    key={item.question}
                    value={`faq-${i}`}
                    className="border border-green-100 rounded-2xl px-5 bg-green-50/30 shadow-sm"
                  >
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-green-700 hover:no-underline py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <OnlineConsultation />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
