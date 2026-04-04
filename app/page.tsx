import Image from "next/image";
import Navbar from "./components/Navbar";
import WorkSection from "./components/WorkSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/background_img.png')" }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 md:pt-0 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Side: Text */}
          <div className="flex flex-col mt-8 md:mt-0 max-w-[600px]">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 md:mb-6">
              Hi, am Ananta Verma
            </h1>

            <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
              am an Architect based out of Ahemdabad, India, with deep passion in
              Innovative modern design that connect folks with their roots with
              keeping in mind the client prefrences and design delivering projets
              that not just ispire but make an impact for the better good.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative h-[400px] sm:h-[500px] md:h-[720px] w-full max-w-[400px] md:max-w-[500px]">
              <Image
                src="/profile.png"
                alt="Ananta Verma"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}