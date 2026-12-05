
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import CreativeSection from "@/components/CreativeSection";
import Contact from "@/components/Contact";
import FAQChatbot from "@/components/FAQChatbot";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">

      {/* 1. Hero Section */}
      <HeroSection />

     

      {/* 3. Skills Section */}
      <SkillsSection />

      {/* 4. Experience Section */}
      <ExperienceSection />

      {/* 5. Projects Section */}
      <Projects />

      {/* 6. Certifications Section */}
      <Certifications />

      {/* 7. Creative Section */}
      <CreativeSection />

       {/* 2. About Section */}
      <AboutSection />


      {/* 8. Contact Section */}
      <Contact />

      {/* 9. FAQ Chatbot */}
      <FAQChatbot />

    </main>
  );
}
