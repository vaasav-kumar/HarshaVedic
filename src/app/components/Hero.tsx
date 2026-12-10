import { Button } from "./ui/button";
import { ArrowRight, Star } from "lucide-react";
import PanchakarmaGif from "../../assets/doctor-patient-panchakarma-conversation.gif";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";

export function Hero() {
  const scrollToConsultation = () => {
    const element = document.getElementById("consultation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-amber-50 to-green-100"></div>
      <div className="absolute top-20 right-10 w-40 h-40 md:w-72 md:h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 left-10 w-40 h-40 md:w-72 md:h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 right-1/4 w-40 h-40 md:w-72 md:h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Floating doodle mascots */}
      <div className="hidden md:block absolute top-28 left-8 lg:left-16 opacity-80 pointer-events-none">
        <LeafDoctorDoodle
          character="vata"
          float
          className="w-20 lg:w-28 -rotate-6"
        />
      </div>
      <div className="hidden lg:block absolute bottom-24 right-8 opacity-80 pointer-events-none">
        <LeafDoctorDoodle
          character="kapha"
          float
          className="w-24 animation-delay-2000"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm text-green-800 rounded-full text-sm shadow-lg border border-green-200">
              <Star className="text-amber-500 fill-amber-500" size={16} />
              <span className="font-semibold">Ancient Wisdom, Modern Care</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Natural Healing at{" "}
              <span className="font-heading text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                Harsha Vedic
              </span>
              <span className="block font-minimal text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-[1.75] text-gray-800 mt-2 md:mt-3">
                Ayurvedic Clinic in Medavakkam, Chennai
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              <span className="font-semibold text-green-700">
                Ayurvedic clinic in Medavakkam, Chennai
              </span>
              , easily accessible from Tambaram, Pallikaranai, Velachery, and
              Perumbakkam. Kerala Panchakarma, detox therapy, pain management,
              and women's health care with{" "}
              <span className="font-semibold text-green-700">
                Dr. Harsita Devi J.K.
              </span>
              . Ayurvedic consultation is available in-person or online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={scrollToConsultation}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-7 text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
              >
                Book Online Consultation
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                onClick={() => {
                  const element = document.getElementById("prakriti");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                variant="outline"
                className="border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white px-8 py-7 text-lg shadow-lg backdrop-blur-sm bg-white/80 transform hover:-translate-y-1 transition-all"
              >
                Take Prakriti Test
              </Button>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-8 pt-6">
              <div className="relative group min-w-0 flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-amber-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
                <div className="relative bg-white/80 backdrop-blur-sm p-3 sm:p-4 rounded-2xl shadow-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-green-700">
                    In-person
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">
                    & online consultation
                  </div>
                </div>
              </div>
              <div className="relative group min-w-0 flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-amber-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
                <div className="relative bg-white/80 backdrop-blur-sm p-3 sm:p-4 rounded-2xl shadow-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-green-700">
                    Chennai
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">
                    Medavakkam clinic
                  </div>
                </div>
              </div>
              <div className="relative group min-w-0 flex-1 basis-full sm:basis-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-amber-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
                <div className="relative bg-white/80 backdrop-blur-sm p-3 sm:p-4 rounded-2xl shadow-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-green-700">
                    Mon–Sat
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">
                    10 AM – 8:30 PM
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative animate-fade-in animation-delay-500 flex justify-center md:justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[460px] xl:max-w-[480px]">
              <div className="rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-gray-800 bg-gray-800">
                <img
                  src={PanchakarmaGif}
                  alt="Online consultation screen for Dr. Harsita at Harsha Vedic"
                  className="w-full h-auto block"
                />
              </div>
              <div className="mt-5 bg-gradient-to-br from-white to-green-50 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-green-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl overflow-hidden bg-white shrink-0 flex items-center justify-center">
                    <LeafDoctorDoodle
                      character="leaf-doctor"
                      className="w-10 h-10 sm:w-12 sm:h-12"
                      alt=""
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-gray-900 text-sm sm:text-base">
                      Dr. Harsita Devi J.K.
                    </div>
                    <div className="text-xs sm:text-sm text-green-700">
                      Ayurvedic Physician
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
