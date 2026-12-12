import { useState } from "react";
import { Video, Clock, CheckCircle, Calendar, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { ConfirmationAlert } from "./ConfirmationAlert";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import { PrimaryButton } from "./PrimaryButton";
import { ds } from "../designSystem";

type AlertState = {
  open: boolean;
  title: string;
  message: string;
  variant: "success" | "error";
};

const fieldClass =
  "mt-1.5 h-10 rounded-xl border-lux-gold/35 bg-white/70 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] placeholder:text-ink-subtle backdrop-blur-sm focus-visible:border-lux-gold focus-visible:ring-lux-gold/30";

export function OnlineConsultation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    concern: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    open: false,
    title: "",
    message: "",
    variant: "success",
  });

  const showAlert = (
    title: string,
    message: string,
    variant: AlertState["variant"] = "success",
  ) => {
    setAlert({ open: true, title, message, variant });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    let errorMessage = "";
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const text = await response.text();
      if (!response.ok) {
        if (response.status === 401) {
          errorMessage =
            "Form backend requires 'Anyone, even anonymous' in Google Apps Script deployment.";
        }
        throw new Error(`Submission failed (${response.status})`);
      }
      let result: { result?: string; message?: string } = {};
      try {
        result = text && text.trim().startsWith("{") ? JSON.parse(text) : {};
      } catch {
        if (
          text.includes("doPost") ||
          text.includes("Script function not found")
        ) {
          errorMessage =
            "Form backend not configured: add a doPost function in your Google Apps Script. See docs/google-apps-script-doPost.gs in this project.";
          throw new Error(errorMessage);
        }
        throw new Error("Invalid response from server");
      }
      void result;
      showAlert(
        "Consultation Scheduled!",
        "Your consultation has been scheduled successfully. We'll contact you shortly to confirm the details.",
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        concern: "",
      });
    } catch (err) {
      console.error(err);
      showAlert(
        "Unable to Schedule",
        errorMessage ||
          "Something went wrong. Please try again or call us at 7904094949.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    {
      icon: Video,
      title: "Video Consultation",
      description: "Secure face-to-face video call",
      color: "from-brand to-brand-strong",
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      description: "Book at your convenient time",
      color: "from-accent to-accent-strong",
    },
    {
      icon: CheckCircle,
      title: "Expert Guidance",
      description: "Personalized plans from Dr. Harsita",
      color: "from-brand-strong to-lux-forest",
    },
    {
      icon: Calendar,
      title: "Follow-up Support",
      description: "Ongoing care after your consult",
      color: "from-accent-strong to-accent-deep",
    },
  ];

  const processSteps = [
    {
      step: 1,
      title: "Book Your Slot",
      desc: "Share details and preferred time",
    },
    {
      step: 2,
      title: "Receive Confirmation",
      desc: "Video link arrives by email",
    },
    {
      step: 3,
      title: "Join Video Call",
      // description removed to save a line
    },
    {
      step: 4,
      title: "Get Treatment Plan",
      // description removed to save a line
    },
  ];

  return (
    <>
      <ConfirmationAlert
        open={alert.open}
        onOpenChange={(open) => setAlert((prev) => ({ ...prev, open }))}
        title={alert.title}
        message={alert.message}
        variant={alert.variant}
      />
      <section
        id="consultation"
        className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent py-10 sm:py-12 md:py-14"
      >
        <div className="absolute top-20 right-10 h-72 w-72 animate-blob rounded-full bg-brand-soft/40 opacity-30 mix-blend-multiply blur-3xl filter" />
        <div className="absolute bottom-20 left-10 h-72 w-72 animate-blob animation-delay-2000 rounded-full bg-accent-soft/40 opacity-30 mix-blend-multiply blur-3xl filter" />
        <div className="pointer-events-none absolute top-20 right-6 z-[1] hidden opacity-90 md:block lg:right-16">
          <LeafDoctorDoodle
            character="leaf-doctor"
            float
            className="w-24 lg:w-28"
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="mb-6 text-center md:mb-8">
            <div className={ds.badge}>
              <Video size={16} className="text-brand" />
              <span className="font-semibold">Online Consultations</span>
            </div>
            <h2 className={`${ds.h2} mb-2`}>
              Ayurvedic Consultation from{" "}
              <span className={ds.h2Accent}>Anywhere</span>
            </h2>
            <p className={`${ds.lead} max-w-2xl`}>
              Book a video consult with{" "}
              <span className="font-semibold text-brand">
                Dr. Harsita Devi J.K.
              </span>{" "}
              — pain care, women's health, stress relief, and more.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
            <div className="relative [perspective:1400px]">
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_40%,rgba(198,163,90,0.32)_0%,transparent_65%)] blur-2xl"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-full bg-lux-night/18 blur-xl"
                aria-hidden
              />

              <div className="animate-paper-drift relative flex flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="relative flex h-full gap-3 overflow-hidden rounded-2xl border border-brand-border/40 bg-white/90 p-3.5 shadow-[0_12px_28px_-20px_rgba(21,128,61,0.22)] backdrop-blur-sm transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_22px_44px_-16px_rgba(21,128,61,0.4),0_10px_24px_-12px_rgba(198,163,90,0.35)] sm:flex-col sm:gap-2.5 sm:p-4"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r ${benefit.color} shadow-md`}
                      >
                        <benefit.icon className="text-white" size={18} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-body-heading text-sm font-semibold text-ink sm:text-base">
                          {benefit.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-snug text-ink-muted sm:text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`${ds.panel} border-lux-gold/25 bg-gradient-to-br from-lux-ivory via-white to-brand-mist p-4 shadow-[0_18px_40px_-22px_rgba(6,26,18,0.28)] transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-lux-gold/50 hover:shadow-[0_24px_48px_-16px_rgba(6,26,18,0.38),0_12px_28px_-12px_rgba(198,163,90,0.4)] sm:p-5`}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className={`${ds.iconBrand} h-8 w-8`}>
                      <CheckCircle className="text-white" size={15} />
                    </span>
                    <h3 className="font-body-heading text-base font-semibold text-ink">
                      Consultation Process
                    </h3>
                  </div>
                  <ol className="space-y-2.5">
                    {processSteps.map((item) => (
                      <li key={item.step} className="flex items-start gap-3">
                        <span
                          className={`${ds.iconBrand} h-8 w-8 shrink-0 text-sm font-bold`}
                        >
                          {item.step}
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <p className="font-body-heading text-sm font-semibold text-ink">
                            {item.title}
                            {"desc" in item && item.desc ? (
                              <span className="font-normal text-ink-muted">
                                {" "}
                                — {item.desc}
                              </span>
                            ) : null}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <Card
              className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-lux-gold/40 bg-gradient-to-br from-lux-ivory via-white to-brand-mist shadow-[0_28px_60px_-20px_rgba(6,26,18,0.45),0_0_0_1px_rgba(198,163,90,0.2)]"
            >
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(198,163,90,0.28)_0%,transparent_45%),radial-gradient(ellipse_at_100%_80%,rgba(21,128,61,0.12)_0%,transparent_50%)]"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lux-gold-bright to-transparent"
                  aria-hidden
                />

                <CardHeader className="relative space-y-1 overflow-hidden border-b border-lux-gold/25 bg-gradient-to-br from-lux-forest via-brand-strong to-lux-night px-5 py-5 sm:px-6">
                  <div
                    className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-lux-gold/25 blur-2xl"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute bottom-0 left-0 h-16 w-40 bg-gradient-to-r from-lux-gold/20 to-transparent blur-xl"
                    aria-hidden
                  />
                  <CardTitle className="font-body-heading relative text-xl text-lux-ivory sm:text-2xl">
                    Book Your Consultation
                  </CardTitle>
                  <CardDescription className="relative text-lux-gold-bright/90">
                    A private session with Dr. Harsita — confirm in minutes
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col gap-3.5"
                  >
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-sm font-semibold text-lux-forest"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className={fieldClass}
                        required
                      />
                    </div>
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <Label
                          htmlFor="email"
                          className="text-sm font-semibold text-lux-forest"
                        >
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className={fieldClass}
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="phone"
                          className="text-sm font-semibold text-lux-forest"
                        >
                          Phone *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Contact number"
                          className={fieldClass}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <Label
                          htmlFor="date"
                          className="text-sm font-semibold text-lux-forest"
                        >
                          Preferred Date *
                        </Label>
                        <Input
                          id="date"
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={handleChange}
                          className={fieldClass}
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="time"
                          className="text-sm font-semibold text-lux-forest"
                        >
                          Preferred Time *
                        </Label>
                        <Input
                          id="time"
                          name="time"
                          type="time"
                          value={formData.time}
                          onChange={handleChange}
                          className={fieldClass}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label
                        htmlFor="concern"
                        className="text-sm font-semibold text-lux-forest"
                      >
                        Health Concern
                      </Label>
                      <Textarea
                        id="concern"
                        name="concern"
                        value={formData.concern}
                        onChange={handleChange}
                        placeholder="Briefly describe your concern…"
                        rows={2}
                        className="mt-1.5 min-h-[4.5rem] rounded-xl border-lux-gold/35 bg-white/70 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] placeholder:text-ink-subtle backdrop-blur-sm focus-visible:border-lux-gold focus-visible:ring-lux-gold/30"
                      />
                    </div>
                    <PrimaryButton
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-auto w-full py-3.5 text-base shadow-[0_18px_40px_-14px_rgba(198,163,90,0.7)]"
                    >
                      <Send size={18} />
                      {isSubmitting ? "Scheduling…" : "Schedule Consultation"}
                    </PrimaryButton>
                    <p className="text-center text-xs text-ink-subtle sm:text-sm">
                      Or call{" "}
                      <a
                        href="tel:7904094949"
                        className="font-semibold text-brand hover:underline"
                      >
                        7904094949
                      </a>{" "}
                      /{" "}
                      <a
                        href="https://wa.me/917904094949"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand hover:underline"
                      >
                        WhatsApp
                      </a>
                    </p>
                  </form>
                </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
