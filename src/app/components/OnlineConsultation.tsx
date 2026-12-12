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
import { TiltCard } from "./TiltCard";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import { PrimaryButton } from "./PrimaryButton";
import { ds } from "../designSystem";

type AlertState = {
  open: boolean;
  title: string;
  message: string;
  variant: "success" | "error";
};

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
      description: "Face-to-face consultation via secure video call",
      color: "from-brand to-brand-strong",
      glowColor: "rgba(21, 128, 61, 0.35)",
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      description: "Book appointments at your convenient time",
      color: "from-accent to-accent-strong",
      glowColor: "rgba(217, 119, 6, 0.35)",
    },
    {
      icon: CheckCircle,
      title: "Expert Guidance",
      description: "Get personalized treatment plans from certified doctors",
      color: "from-brand-strong to-lux-forest",
      glowColor: "rgba(20, 83, 45, 0.35)",
    },
    {
      icon: Calendar,
      title: "Follow-up Support",
      description: "Ongoing care and monitoring of your progress",
      color: "from-accent-strong to-accent-deep",
      glowColor: "rgba(180, 83, 9, 0.35)",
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
        className={ds.sectionBlendForest}
      >
        <div className="absolute top-20 right-10 h-72 w-72 animate-blob rounded-full bg-brand-soft/40 opacity-30 mix-blend-multiply blur-3xl filter" />
        <div className="absolute bottom-20 left-10 h-72 w-72 animate-blob animation-delay-2000 rounded-full bg-accent-soft/40 opacity-30 mix-blend-multiply blur-3xl filter" />
        <div className="pointer-events-none absolute top-28 right-6 z-[1] hidden opacity-90 md:block lg:right-16">
          <LeafDoctorDoodle
            character="leaf-doctor"
            float
            className="w-28 lg:w-36"
          />
        </div>
        <div className="pointer-events-none absolute bottom-16 left-8 z-[1] hidden opacity-80 lg:block">
          <LeafDoctorDoodle
            character="bottle"
            float
            className="w-24 rotate-6 animation-delay-2000"
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className={ds.sectionIntro}>
            <div className={ds.badge}>
              <Video size={16} className="text-brand" />
              <span className="font-semibold">Online Consultations</span>
            </div>
            <h2 className={ds.h2}>
              Ayurvedic Consultation from{" "}
              <span className={ds.h2Accent}>Anywhere</span>
            </h2>
            <p className={ds.lead}>
              Can't visit our Medavakkam clinic? Book an Ayurvedic consultation
              with{" "}
              <span className="font-semibold text-brand">
                Dr. Harsita Devi J.K.
              </span>
              , your Ayurveda doctor in Chennai — for pain management, women's
              health, stress relief, and more
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl items-start gap-8 md:gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="grid gap-4 [perspective:1000px] sm:grid-cols-2">
                {benefits.map((benefit, index) => (
                  <TiltCard
                    key={index}
                    glowColor={benefit.glowColor}
                    className="h-full rounded-3xl"
                  >
                    <div className="group relative h-full overflow-hidden rounded-3xl">
                      <div
                        className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${benefit.color} opacity-15 blur transition group-hover:opacity-25`}
                      />
                      <div
                        className={`relative h-full ${ds.panel} bg-gradient-to-br from-brand-mist/60 to-white p-6`}
                      >
                        <div
                          className={`mb-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${benefit.color} shadow-md`}
                        >
                          <benefit.icon className="text-white" size={24} />
                        </div>
                        <h4 className="font-body-heading mb-2 font-semibold text-ink">
                          {benefit.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>

              <Card
                className={`border-0 ${ds.panel} bg-gradient-to-br from-brand-mist/70 to-accent-mist/50 shadow-xl`}
              >
                <CardHeader>
                  <CardTitle className="font-body-heading flex items-center gap-2">
                    <span className={`${ds.iconBrand} h-8 w-8 rounded-full`}>
                      <CheckCircle className="text-white" size={16} />
                    </span>
                    Consultation Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: "Book Your Slot",
                      desc: "Fill the form with your details and preferred time",
                    },
                    {
                      step: 2,
                      title: "Receive Confirmation",
                      desc: "Get video call link and appointment details via email",
                    },
                    {
                      step: 3,
                      title: "Join Video Call",
                      desc: "Connect with Dr. Harsita Devi J.K. at scheduled time",
                    },
                    {
                      step: 4,
                      title: "Get Treatment Plan",
                      desc: "Receive personalized care plan and prescriptions",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div
                        className={`${ds.iconBrand} h-10 w-10 shrink-0 font-bold`}
                      >
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <p className="font-body-heading font-semibold text-ink">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm text-ink-muted">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card
              className={`overflow-hidden border-0 shadow-2xl md:sticky md:top-24 ${ds.panelSolid}`}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand-strong to-brand-deep" />
                <CardHeader className="relative text-white">
                  <CardTitle className="font-body-heading text-2xl">
                    Book Your Consultation
                  </CardTitle>
                  <CardDescription className="text-brand-mist">
                    Fill in your details and we'll get back to you
                  </CardDescription>
                </CardHeader>
              </div>
              <CardContent className="pb-8 pt-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label
                      htmlFor="name"
                      className="font-semibold text-ink"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="mt-2 border-brand-border focus:border-brand"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="font-semibold text-ink"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="mt-2 border-brand-border focus:border-brand"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="phone"
                      className="font-semibold text-ink"
                    >
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your contact number"
                      className="mt-2 border-brand-border focus:border-brand"
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="date"
                        className="font-semibold text-ink"
                      >
                        Preferred Date *
                      </Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="mt-2 border-brand-border focus:border-brand"
                        required
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="time"
                        className="font-semibold text-ink"
                      >
                        Preferred Time *
                      </Label>
                      <Input
                        id="time"
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="mt-2 border-brand-border focus:border-brand"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="concern"
                      className="font-semibold text-ink"
                    >
                      Health Concern
                    </Label>
                    <Textarea
                      id="concern"
                      name="concern"
                      value={formData.concern}
                      onChange={handleChange}
                      placeholder="Briefly describe your health concern..."
                      rows={4}
                      className="mt-2 border-brand-border focus:border-brand"
                    />
                  </div>
                  <PrimaryButton
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-6 text-lg"
                  >
                    <Send size={20} />
                    {isSubmitting ? "Scheduling…" : "Schedule Consultation"}
                  </PrimaryButton>
                  <p className="pt-2 text-center text-sm text-ink-subtle">
                    Or call us at{" "}
                    <a
                      href="tel:7904094949"
                      className="font-semibold text-brand hover:underline"
                    >
                      7904094949
                    </a>{" "}
                    or{" "}
                    <a
                      href="https://wa.me/917904094949"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#25D366] hover:underline"
                    >
                      WhatsApp us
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
