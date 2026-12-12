import {
  ClipboardList,
  CheckCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import {
  LeafDoctorDoodle,
  type DoodleCharacter,
} from "./LeafDoctorDoodle";
import { PrimaryButton } from "./PrimaryButton";
import { ds } from "../designSystem";

export function PrakritiAssessment() {
  const doshas: {
    name: string;
    element: string;
    description: string;
    accent: string;
    chip: string;
    doodle: DoodleCharacter;
  }[] = [
    {
      name: "Vata",
      element: "Air & Space",
      description: "Movement, creativity, and flexibility",
      accent: "text-brand-strong",
      chip: "bg-brand-mist text-brand-ink border-brand-border",
      doodle: "vata",
    },
    {
      name: "Pitta",
      element: "Fire & Water",
      description: "Transformation, intelligence, and metabolism",
      accent: "text-accent-strong",
      chip: "bg-accent-mist text-accent-deep border-accent-border",
      doodle: "bottle",
    },
    {
      name: "Kapha",
      element: "Earth & Water",
      description: "Structure, stability, and nourishment",
      accent: "text-brand",
      chip: "bg-brand-soft/60 text-brand-deep border-brand-border",
      doodle: "kapha",
    },
  ];

  const benefits = [
    "Understand your unique body constitution (Prakriti)",
    "Identify current imbalances (Vikriti)",
    "Get personalized diet recommendations",
    "Receive customized lifestyle suggestions",
    "Discover suitable Ayurvedic treatments",
    "Learn about your strengths and tendencies",
  ];

  const handleFormClick = () => {
    const googleFormUrl =
      "https://docs.google.com/forms/d/e/1FAIpQLSfSr7eVWbBR_i9ZNlj7xw1YaoDYUaMSEzY0e0LFLE6-matZuA/viewform?usp=sharing&ouid=105114454375095617855";
    window.open(googleFormUrl, "_blank");
  };

  return (
    <section
      id="prakriti"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent !py-10 sm:!py-12 md:!py-14"
    >
      <div className="absolute top-16 right-10 h-56 w-56 animate-blob rounded-full bg-accent-soft/40 opacity-40 mix-blend-multiply blur-3xl filter" />
      <div className="absolute bottom-16 left-10 h-56 w-56 animate-blob animation-delay-2000 rounded-full bg-brand-soft/50 opacity-40 mix-blend-multiply blur-3xl filter" />
      <div className="pointer-events-none absolute top-16 right-6 z-[1] hidden opacity-80 md:block lg:right-14">
        <LeafDoctorDoodle character="kapha" float className="w-16 lg:w-20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className={ds.sectionIntro}>
          <div className={ds.badgeAccent}>
            <ClipboardList size={16} className="text-accent-strong" />
            <span className="font-semibold">Know Your Dosha</span>
          </div>
          <h2 className={ds.h2}>
            Prakriti <span className={ds.h2Accent}>Assessment</span>
          </h2>
          <p className={ds.lead}>
            Discover your Ayurvedic body constitution — the foundation of
            personalized treatment and optimal health.
          </p>
        </div>

        <div className="mb-6 grid items-stretch gap-4 lg:mb-8 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col gap-3">
            <Card className={`${ds.panel} border-0`}>
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong shadow-md">
                    <Sparkles className="text-white" size={20} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 font-body-heading text-lg font-bold text-ink">
                      What is Prakriti?
                    </h3>
                    <p className="text-sm leading-snug text-ink-muted">
                      Your unique body-mind constitution — a balance of{" "}
                      <span className="font-semibold text-brand-strong">
                        Vata
                      </span>
                      ,{" "}
                      <span className="font-semibold text-accent-strong">
                        Pitta
                      </span>
                      , and{" "}
                      <span className="font-semibold text-brand">Kapha</span>{" "}
                      that shapes body, mind, and health tendencies.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {doshas.map((dosha) => (
              <Card key={dosha.name} className={`${ds.panel} border-0`}>
                <CardContent className="px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-border/40 bg-surface">
                      <LeafDoctorDoodle
                        character={dosha.doodle}
                        className="h-9 w-9"
                        alt=""
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className={`font-body-heading text-base font-bold ${dosha.accent}`}
                        >
                          {dosha.name} Dosha
                        </h4>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${dosha.chip}`}
                        >
                          {dosha.element}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted sm:text-sm">
                        {dosha.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="relative flex h-full min-h-0">
            <div className="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-r from-lux-gold/35 via-brand/25 to-lux-gold/15 opacity-50 blur-2xl" />
            <Card className="relative flex h-full w-full flex-col overflow-hidden border border-lux-gold/30 bg-gradient-to-br from-lux-forest via-brand-strong to-lux-night shadow-[0_28px_60px_-24px_rgba(6,26,18,0.65)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(232,213,163,0.22)_0%,transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(21,128,61,0.35)_0%,transparent_50%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-lux-night/50 via-transparent to-white/5" />
              <CardContent className="relative z-10 flex h-full flex-col p-4 sm:p-5 md:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-lg backdrop-blur-md">
                    <ClipboardList
                      className="text-lux-gold-bright"
                      size={22}
                    />
                  </div>
                  <h3 className="font-body-heading text-lg font-bold leading-tight text-lux-ivory sm:text-xl md:text-2xl">
                    Take Your Prakriti Assessment
                  </h3>
                </div>
                <p className="mb-3 text-sm leading-snug text-lux-mist">
                  A 5–7 minute questionnaire to uncover your constitution — so
                  Dr. Harsita can tailor diet, lifestyle, and treatment to you.
                </p>

                <div className="mb-4 flex flex-1 flex-col gap-2.5">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-2.5 text-lux-mist"
                    >
                      <CheckCircle
                        className="mt-0.5 shrink-0 text-lux-gold"
                        size={16}
                      />
                      <span className="text-sm leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>

                <PrimaryButton
                  onClick={handleFormClick}
                  className="w-full px-6 py-3.5 text-base"
                >
                  <ExternalLink size={18} />
                  Start Assessment Now
                </PrimaryButton>

                <p className="mt-3 text-center text-xs text-lux-mist/90">
                  ✓ Free Assessment • ✓ Takes 5-7 Minutes • ✓ Instant Results
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-3">
          {[
            {
              title: "Comprehensive Questions",
              body: "Physical, mental, and emotional traits covered in detail",
              icon: <ClipboardList className="text-white" size={18} />,
              iconBg: "from-brand to-brand-strong",
            },
            {
              title: "Accurate Analysis",
              body: "Dosha ID grounded in authentic Ayurvedic principles",
              icon: (
                <span className="text-sm font-bold text-white" aria-hidden>
                  ◆
                </span>
              ),
              iconBg: "from-accent to-accent-strong",
            },
            {
              title: "Expert Review",
              body: "Dr. Harsita reviews results for personalized guidance",
              icon: <CheckCircle className="text-lux-gold-bright" size={18} />,
              iconBg: "from-brand-strong to-lux-forest",
            },
          ].map((item) => (
            <Card key={item.title} className={`${ds.panel} border-0`}>
              <CardContent className="flex items-start gap-3 p-3.5 sm:p-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r ${item.iconBg} shadow-md`}
                >
                  {item.icon}
                </div>
                <div className="min-w-0 text-left">
                  <h4 className="font-body-heading text-sm font-bold text-ink">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-snug text-ink-muted">
                    {item.body}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
