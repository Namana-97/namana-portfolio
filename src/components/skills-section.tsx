import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { toolkit } from "@/data/portfolio-data";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <Reveal>
        <SectionTag index="05" label="Skills" />
        <div className="section-heading-row section-heading-row--solo">
          <h2 className="section-title">Skills</h2>
        </div>
      </Reveal>

      <div className="toolkit-grid">
        {toolkit.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.04}>
            <InteractivePanel as="article" className="toolkit-row">
              <h3>{group.title}</h3>
              <p>{group.detail}</p>
            </InteractivePanel>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
