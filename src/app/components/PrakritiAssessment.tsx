import {
  ClipboardList,
  CheckCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  LeafDoctorDoodle,
  type DoodleCharacter,
} from "./LeafDoctorDoodle";

const panelClass =
  "rounded-3xl border border-brand-border/50 bg-white/70 shadow-[0_16px_40px_-24px_rgba(21,128,61,0.28)] backdrop-blur-xl";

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
      className="relative overflow-hidden bg-gradient-to-br from-surface via-accent-mist to-brand-mist py-12 sm:py-16 md:py-20"
    >
      <div className="absolute top-20 right-10 h-72 w-72 animate-blob rounded-full bg-accent-soft/40 opacity-40 mix-blend-multiply blur-3xl filter" />
      <div className="absolute bottom-20 left-10 h-72 w-72 animate-blob animation-delay-2000 rounded-full bg-brand-soft/50 opacity-40 mix-blend-multiply blur-3xl filter" />
      <div className="pointer-events-none absolute top-24 right-6 z-[1] hidden opacity-80 md:block lg:right-16">
        <LeafDoctorDoodle character="kapha" float className="w-24 lg:w-32" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-mist px-4 py-2 text-sm text-accent-strong shadow-sm">
            <ClipboardList size={16} className="text-accent" />
            <span className="font-semibold">Know Your Dosha</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-ink sm:text-4xl md:text-5xl">
            Prakriti{" "}
            <span className="bg-gradient-to-r from-brand to-brand-deep bg-clip-text text-transparent">
              Assessment
            </span>
          </h2>
          <p className="mx-auto max-w-3xl px-2 text-base text-ink-muted md:text-lg">
            Discover your unique Ayurvedic body constitution through our
            comprehensive Prakriti Assessment. Understanding your Prakriti is
            the foundation of personalized Ayurvedic treatment and optimal
            health.
          </p>
        </div>

        <div className="mb-10 grid items-stretch gap-6 lg:mb-14 lg:grid-cols-2 lg:gap-8">
          {/* Left — shared glass panel system */}
          <div className="flex flex-col gap-4">
            <Card className={`${panelClass} border-0`}>
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-strong shadow-md sm:h-14 sm:w-14">
                    <Sparkles className="text-white" size={26} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-2 font-body-heading text-xl font-bold text-ink sm:text-2xl">
                      What is Prakriti?
                    </h3>
                    <p className="leading-relaxed text-ink-muted">
                      Prakriti is your unique Ayurvedic body-mind constitution
                      determined at conception. It&apos;s a combination of three
                      fundamental energies or Doshas:{" "}
                      <span className="font-semibold text-brand-strong">
                        Vata
                      </span>
                      ,{" "}
                      <span className="font-semibold text-accent-strong">
                        Pitta
                      </span>
                      , and{" "}
                      <span className="font-semibold text-brand">Kapha</span>.
                      Each person has a unique balance of these doshas that
                      influences physical characteristics, mental tendencies,
                      and susceptibility to health issues.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {doshas.map((dosha) => (
              <Card key={dosha.name} className={`${panelClass} border-0`}>
                <CardContent className="px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand-border/40 bg-surface">
                      <LeafDoctorDoodle
                        character={dosha.doodle}
                        className="h-12 w-12"
                        alt=""
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h4
                          className={`font-body-heading text-lg font-bold ${dosha.accent}`}
                        >
                          {dosha.name} Dosha
                        </h4>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${dosha.chip}`}
                        >
                          {dosha.element}
                        </span>
                      </div>
                      <p className="text-sm text-ink-muted">
                        {dosha.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right — CTA matches radius + brand system */}
          <div className="relative flex h-full min-h-0">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-lux-gold/35 via-brand/25 to-lux-gold/15 opacity-50 blur-2xl" />
            <Card
              className={`relative flex h-full w-full flex-col overflow-hidden border border-lux-gold/30 bg-gradient-to-br from-lux-forest via-brand-strong to-lux-night shadow-[0_28px_60px_-24px_rgba(6,26,18,0.65)]`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(232,213,163,0.22)_0%,transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(21,128,61,0.35)_0%,transparent_50%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-lux-night/50 via-transparent to-white/5" />
              <CardContent className="relative z-10 flex h-full flex-col p-5 sm:p-6 md:p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-xl backdrop-blur-md">
                  <ClipboardList className="text-lux-gold-bright" size={28} />
                </div>
                <h3 className="mb-3 font-body-heading text-xl font-bold text-lux-ivory sm:text-2xl md:text-3xl">
                  Take Your Prakriti Assessment
                </h3>
                <p className="mb-5 leading-relaxed text-lux-mist">
                  Complete our detailed questionnaire to discover your unique
                  Ayurvedic constitution. This assessment takes only 5-7 minutes
                  and will help Dr. Harsita Devi J.K. provide you with
                  personalized treatment recommendations.
                </p>

                <div className="mb-6 flex-1 space-y-2.5">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-3 text-lux-mist"
                    >
                      <CheckCircle
                        className="mt-0.5 flex-shrink-0 text-lux-gold"
                        size={18}
                      />
                      <span className="text-sm leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  onClick={handleFormClick}
                  className="w-full rounded-2xl bg-lux-gold py-6 text-lg font-semibold text-lux-night shadow-[0_16px_40px_-16px_rgba(198,163,90,0.7)] transition-all hover:-translate-y-1 hover:bg-lux-gold-bright"
                >
                  <ExternalLink className="mr-2" size={20} />
                  Start Assessment Now
                </Button>

                <p className="mt-4 text-center text-sm text-lux-mist/90">
                  ✓ Free Assessment • ✓ Takes 5-7 Minutes • ✓ Instant Results
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              title: "Comprehensive Questions",
              body: "Detailed questionnaire covering physical, mental, and emotional characteristics",
              icon: <ClipboardList className="text-white" size={22} />,
              iconBg: "from-brand to-brand-strong",
            },
            {
              title: "Accurate Analysis",
              body: "Get precise dosha identification based on authentic Ayurvedic principles",
              icon: (
                <span className="text-lg font-bold text-white" aria-hidden>
                  ◆
                </span>
              ),
              iconBg: "from-accent to-accent-strong",
            },
            {
              title: "Expert Review",
              body: "Dr. Harsita Devi J.K. will review your assessment and provide personalized guidance",
              icon: <CheckCircle className="text-lux-gold-bright" size={22} />,
              iconBg: "from-brand-strong to-lux-forest",
            },
          ].map((item) => (
            <Card key={item.title} className={`${panelClass} border-0`}>
              <CardContent className="p-6 text-center">
                <div
                  className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r ${item.iconBg} shadow-md`}
                >
                  {item.icon}
                </div>
                <h4 className="mb-2 font-body-heading font-bold text-ink">
                  {item.title}
                </h4>
                <p className="text-sm text-ink-muted">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
