import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { experience } from "@/data/portfolio-data";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <SectionTag index="04" label="Experience" />
        <div className="section-heading-row">
          <h2 className="section-title">Experience</h2>
          <p className="section-note">
            My professional experience includes shipping internal business applications, workflow
            automations, dashboards, and process integrations. The featured projects add the
            backend and distributed-systems depth on top of that foundation.
          </p>
        </div>
      </Reveal>

      <div className="timeline">
        {experience.map((entry, index) => (
          <Reveal key={`${entry.company}-${entry.period}`} delay={index * 0.06}>
            <article className="timeline-entry">
              <div className="timeline-entry__period">{entry.period}</div>
              <div className="timeline-entry__marker" aria-hidden="true" />
              <InteractivePanel className="timeline-entry__body">
                <div className="timeline-entry__header">
                  <div>
                    <h3>{entry.role}</h3>
                    <p>{entry.company}</p>
                  </div>
                  <p className="timeline-entry__summary">{entry.summary}</p>
                </div>
                <ul className="timeline-entry__list">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </InteractivePanel>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
