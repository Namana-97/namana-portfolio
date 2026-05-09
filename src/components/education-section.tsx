import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { education } from "@/data/portfolio-data";

export function EducationSection() {
  return (
    <section id="education" className="section-shell">
      <Reveal>
        <SectionTag index="06" label="Education" />
        <div className="section-heading-row section-heading-row--solo">
          <h2 className="section-title">Education</h2>
        </div>
      </Reveal>

      <div className="education-list">
        {education.map((entry, index) => {
          const note = entry.note.trim();

          return (
            <Reveal key={`${entry.degree}-${entry.school}`} delay={index * 0.05}>
              <InteractivePanel
                as="article"
                className={`education-entry${note ? "" : " education-entry--no-note"}`}
              >
                <div className="education-entry__date">{entry.date}</div>
                <div className="education-entry__body">
                  <h3>{entry.degree}</h3>
                  <p>{entry.school}</p>
                </div>
                {note ? <div className="education-entry__note">{note}</div> : null}
              </InteractivePanel>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
