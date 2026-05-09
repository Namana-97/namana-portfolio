import { LinkCluster } from "@/components/link-cluster";
import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import { researchProjects } from "@/data/portfolio-data";

export function ResearchSection() {
  return (
    <section id="research" className="section-shell">
      <Reveal>
        <SectionTag index="07" label="Research" />
        <div className="section-heading-row">
          <h2 className="section-title">Research and academic collaboration</h2>
          <p className="section-note">
            This section supports the retrieval, evaluation, and applied ML side of the portfolio.
            I keep it separate from the main backend engineering case studies on purpose.
          </p>
        </div>
      </Reveal>

      <div className="archive-list">
        {researchProjects.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <InteractivePanel as="article" className="archive-entry">
              <div className="archive-entry__kind">
                <span>{item.kind}</span>
                <span>{item.collaboration}</span>
              </div>

              <div className="archive-entry__body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tag-list tag-list--muted">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="archive-entry__source">
                <p>{item.source}</p>
                <LinkCluster links={[{ label: "Project Report", href: item.link }]} compact />
              </div>
            </InteractivePanel>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
