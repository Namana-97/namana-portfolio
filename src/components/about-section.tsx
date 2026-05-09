import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { about } from "@/data/portfolio-data";

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-shell--about">
      <Reveal className="about-intro">
        <SectionTag index="01" label="About" />
        <h2 className="section-title section-title--narrow">{about.heading}</h2>
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-copy" delay={0.04}>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal className="about-columns" delay={0.08}>
          {about.columns.map((column) => (
            <InteractivePanel key={column.title} className="about-column">
              <h3>{column.title}</h3>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </InteractivePanel>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
