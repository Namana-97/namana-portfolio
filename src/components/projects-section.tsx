import { LinkCluster } from "@/components/link-cluster";
import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/section-tag";
import {
  additionalPublicProjects,
  featuredProjects,
  getProjectLinks,
  privateProjects,
  type ProjectRecord,
} from "@/data/portfolio-data";

function ProjectLinkArea({
  project,
  compact = false,
}: {
  project: ProjectRecord;
  compact?: boolean;
}) {
  const links = getProjectLinks(project);

  if (links.length > 0) {
    return <LinkCluster links={links} compact={compact} />;
  }

  return (
    <p className={`project-link-placeholder${compact ? " project-link-placeholder--compact" : ""}`}>
      No public artifact linked.
    </p>
  );
}

function CaseStudy({ project, index }: { project: ProjectRecord; index: number }) {
  return (
    <InteractivePanel
      as="article"
      className={`case-study${index === 0 ? " case-study--lead" : ""}${index % 2 === 1 ? " case-study--reverse" : ""}`}
    >
      <div className="case-study__rail">
        <p className="case-study__index">{(index + 1).toString().padStart(2, "0")}</p>
        <div className="case-study__meta">
          <span>{project.sourceType}</span>
          {project.collaboration ? <span>{project.collaboration}</span> : null}
        </div>
        <div className="tag-list tag-list--muted">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <ProjectLinkArea project={project} compact />
      </div>

      <div className="case-study__body">
        <div className="case-study__header">
          <h3>{project.title}</h3>
        </div>

        <div className="case-study__grid">
          <div className="case-study__block">
            <p className="case-study__label">System</p>
            <p>{project.summary}</p>
          </div>
          <div className="case-study__block">
            <p className="case-study__label">My work</p>
            <p>{project.whatIBuilt}</p>
          </div>
          <div className="case-study__block">
            <p className="case-study__label">Technical scope</p>
            <p>{project.scope}</p>
          </div>
          <div className="case-study__block">
            <p className="case-study__label">Proof</p>
            <p>{project.proof}</p>
          </div>
        </div>

        {project.technicalNotes?.length ? (
          <div className="case-study__notes">
            <p className="case-study__label">Implementation notes</p>
            <ul className="case-study__notes-list">
              {project.technicalNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </InteractivePanel>
  );
}

function ProjectRow({ project }: { project: ProjectRecord }) {
  return (
    <InteractivePanel as="article" className="project-row">
      <div className="project-row__head">
        <div>
          <p className="project-row__type">{project.sourceType}</p>
          <h4>{project.title}</h4>
        </div>
        {project.collaboration ? (
          <p className="project-row__collaboration">{project.collaboration}</p>
        ) : null}
      </div>

      <div className="project-row__summary">
        <div className="project-row__block">
          <p className="project-row__label">System</p>
          <p>{project.summary}</p>
        </div>
        <div className="project-row__block">
          <p className="project-row__label">My work</p>
          <p>{project.whatIBuilt}</p>
        </div>
      </div>

      <div className="project-row__support">
        <div className="project-row__block">
          <p className="project-row__label">Technical scope</p>
          <p>{project.scope}</p>
        </div>
        <div className="project-row__block">
          <p className="project-row__label">Proof</p>
          <p>{project.proof}</p>
        </div>
        <div className="tag-list tag-list--muted">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <ProjectLinkArea project={project} compact />
      </div>
    </InteractivePanel>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <Reveal>
        <SectionTag index="03" label="Projects" />
        <div className="section-heading-row section-heading-row--projects">
          <h2 className="section-title">Projects</h2>
          <p className="section-note">
            If you're reading this for backend roles, the featured projects are the ones I'd spend
            time on first. Everything below them is useful context, but not the main case.
          </p>
        </div>
      </Reveal>

      {featuredProjects.length > 0 ? (
        <div className="case-study-list">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <CaseStudy project={project} index={index} />
            </Reveal>
          ))}
        </div>
      ) : null}

      <div className="project-groups">
        <div className="project-group">
          <Reveal>
            <div className="project-group__header">
              <div>
                <h3>Other public projects</h3>
                <p>Useful context for application work, backend breadth, and general engineering range.</p>
              </div>
              <span>{additionalPublicProjects.length.toString().padStart(2, "0")}</span>
            </div>
          </Reveal>

          <div className="project-index">
            {additionalPublicProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.03}>
                <ProjectRow project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="project-group">
          <Reveal>
            <div className="project-group__header">
              <div>
                <h3>Coursework and private projects</h3>
                <p>Included for completeness, but not what I would want to lead with in a hiring conversation.</p>
              </div>
              <span>{privateProjects.length.toString().padStart(2, "0")}</span>
            </div>
          </Reveal>

          <div className="project-index">
            {privateProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.03}>
                <ProjectRow project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
