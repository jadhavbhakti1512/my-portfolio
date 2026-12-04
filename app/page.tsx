import AboutSection from "@/components/AboutSection"
import HeroSection from "@/components/HeroSection"
import ProjectsSection from "@/components/Certifications"  
import FAQChatbot from "@/components/FAQChatbot"
import Projects from "@/components/Projects"
import SkillsSection from "@/components/SkillsSection";
import Contact from "@/components/Contact";
import CreativeSection from "@/components/CreativeSection";
import ExperienceSection from "@/components/ExperienceSection";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 md:max-w-5xl ">
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <Projects />
      <ProjectsSection />
      <AboutSection />
      <CreativeSection />
      <Contact />
      <FAQChatbot /> 
       
    </main>
  )
}
