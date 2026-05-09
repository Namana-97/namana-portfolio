import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { ImplementationNotesSection } from "@/components/implementation-notes-section";
import { ProjectsSection } from "@/components/projects-section";
import { ResearchSection } from "@/components/research-section";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <div className="page-shell">
      <div className="page-grain" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />
      <SiteHeader />

      <main className="page-layout">
        <HeroSection />

        <div className="page-sections">
          <AboutSection />
          <ImplementationNotesSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
          <ResearchSection />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
