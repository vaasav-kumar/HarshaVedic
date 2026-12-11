import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Droplets,
  Leaf,
  Sparkles,
  Stethoscope,
  HeartPulse,
  User,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { TiltCard } from "./TiltCard";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import PanchakarmaDetox from "../../assets/panchakarma-detox.webp";
import HerbalTreatments from "../../assets/herbal-treatments.webp";
import TherapeuticMassages from "../../assets/therapeutic-massages.webp";
import ChronicDiseaseManagement from "../../assets/chronic-disease-management.webp";
import StressAndAnxietyRelief from "../../assets/stress-and-anxiety-relief.webp";
import DietManagement from "../../assets/diet-management.webp";
import { SERVICE_PAGES } from "../config/servicePages";

export function Services() {
  const services = [
    {
      icon: Droplets,
      title: "Kerala Panchakarma & Detox Therapy",
      description:
        "Authentic Kerala Panchakarma detox therapy for deep cleansing, toxin elimination, and natural healing",
      image: PanchakarmaDetox,
      color: "from-cyan-500 to-blue-600",
      glowColor: "rgba(6, 182, 212, 0.4)",
      to: "/panchakarma",
    },
    {
      icon: Leaf,
      title: "Herbal Treatments",
      description:
        "Custom herbal formulations prepared according to your specific health needs",
      image: HerbalTreatments,
      color: "from-green-500 to-emerald-600",
      glowColor: "rgba(34, 197, 94, 0.4)",
    },
    {
      icon: Sparkles,
      title: "Therapeutic Massages",
      description:
        "Ayurvedic massage in Medavakkam — Abhyanga, Shirodhara, and traditional therapeutic bodywork",
      image: TherapeuticMassages,
      color: "from-purple-500 to-pink-600",
      glowColor: "rgba(168, 85, 247, 0.4)",
      to: "/ayurvedic-massage",
    },
    {
      icon: Stethoscope,
      title: "Pain Management",
      description:
        "Ayurvedic care for arthritis, joint pain, and related chronic conditions",
      image: ChronicDiseaseManagement,
      color: "from-orange-500 to-red-600",
      glowColor: "rgba(249, 115, 22, 0.4)",
      to: "/knee-pain-treatment",
    },
    {
      icon: HeartPulse,
      title: "Stress Relief",
      description:
        "Ayurvedic therapies for stress relief, anxiety, and emotional balance through natural healing",
      image: StressAndAnxietyRelief,
      color: "from-rose-500 to-pink-600",
      glowColor: "rgba(244, 63, 94, 0.4)",
      to: "/shirodhara",
    },
    {
      icon: User,
      title: "Ayurvedic Consultation",
      description:
        "Book an Ayurvedic consultation with our Ayurveda doctor — in-person at our wellness centre in Medavakkam, Chennai or online",
      image: DietManagement,
      to: "/doctor",
      color: "from-lime-500 to-green-600",
      glowColor: "rgba(132, 204, 22, 0.4)",
    },
  ];

  return (
    <section
      id="services"
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-green-50 to-amber-50 relative overflow-x-clip"
    >
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0z' fill='%2316a34a' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      ></div>
      <div className="hidden md:block absolute bottom-10 left-4 lg:left-10 opacity-80 pointer-events-none z-[1]">
        <LeafDoctorDoodle
          character="bottle"
          float
          className="w-24 lg:w-32 rotate-6"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16 relative">
          <div className="hidden sm:block absolute -top-2 left-0 md:left-8 lg:left-20 opacity-90">
            <LeafDoctorDoodle
              character="vata-thinking"
              float
              className="w-20 md:w-28 -rotate-6"
            />
          </div>
          <div className="hidden sm:block absolute -top-4 right-0 md:right-8 lg:right-20 opacity-90">
            <LeafDoctorDoodle character="kapha" className="w-16 md:w-20" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm mb-4 shadow-md">
            <Sparkles size={16} className="text-green-600" />
            <span className="font-semibold">Our Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
              Ayurvedic Care
            </span>{" "}
            in Medavakkam, Chennai
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            From Panchakarma therapy and detox to Ayurvedic joint pain care,
            women's wellness, and Shirodhara — Harsha Vedic is your Ayurvedic
            wellness centre in Medavakkam, offering natural healing tailored to
            your needs
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 [perspective:1000px]">
          {services.map((service, index) => {
            const card = (
              <Card
                className={`group gap-0 border border-white/80 bg-white overflow-hidden relative h-full shadow-md rounded-xl ${
                  "to" in service && service.to
                    ? "cursor-pointer"
                    : "cursor-text select-text"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative h-44 sm:h-52 md:h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between">
                    <div
                      className={`w-14 h-14 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all`}
                    >
                      <service.icon className="text-white" size={28} />
                    </div>
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                </div>
                <CardHeader className="px-4 pt-3 pb-1">
                  <CardTitle className="font-body-heading text-xl group-hover:text-green-700 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-b-xl transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}
                ></div>
              </Card>
            );

            return (
              <TiltCard
                key={index}
                glowColor={service.glowColor}
                className="h-full rounded-xl"
              >
                {"to" in service && service.to ? (
                  <Link to={service.to} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </TiltCard>
            );
          })}
        </div>

        {/* Specialized Treatment Pages */}
        <div className="mt-16 md:mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Specialized{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                Ayurvedic Treatments
              </span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Targeted Ayurvedic care in Medavakkam, Chennai — book a
              consultation for your specific health concern
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {SERVICE_PAGES.map((page) => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="group flex items-center justify-between bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-all border border-green-100 hover:border-green-300"
              >
                <div className="min-w-0 pr-3">
                  <h4 className="font-body-heading font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    {page.h1
                      .replace(" in Chennai", "")
                      .replace(" in Medavakkam, Chennai", "")}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {page.subtitle}
                  </p>
                </div>
                <ArrowRight
                  className="text-green-600 flex-shrink-0 group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
