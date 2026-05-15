import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { implementationNotes } from "@/data/portfolio-data";

export function ImplementationNotesSection() {
  return (
    <section id="notes" className="section-shell">
      <Reveal>
        <SectionTag index="02" label="Read" />
        <div className="section-heading-row">
          <h2 className="section-title">How to read the work</h2>
          <p className="section-note">
            Read this first if you're evaluating me for backend roles. It explains how the
            professional Power Platform and application-delivery work connects to the backend and
            systems-heavy project work.
          </p>
        </div>
      </Reveal>

      <div className="notes-list">
        {implementationNotes.map((note, index) => (
          <Reveal key={note.title} delay={index * 0.04}>
            <InteractivePanel as="article" className="notes-entry">
              <div className="notes-entry__body">
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </div>
              {"projects" in note ? (
                <div className="tag-list tag-list--muted">
                  {note.projects.map((project) => (
                    <span key={project}>{project}</span>
                  ))}
                </div>
              ) : null}
            </InteractivePanel>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
