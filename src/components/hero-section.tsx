import { InteractivePanel } from "@/components/motion/interactive-panel";
import { Reveal } from "@/components/motion/reveal";
import { LinkCluster } from "@/components/link-cluster";
import { hero } from "@/data/portfolio-data";

export function HeroSection() {
  return (
    <section id="top" className="hero-shell">
      <Reveal className="hero-copy">
        <p className="hero-eyebrow">{hero.eyebrow}</p>
        <h1 className="hero-title">{hero.title}</h1>
        <p className="hero-intro">{hero.intro}</p>
        <p className="hero-note">{hero.note}</p>
        <LinkCluster links={hero.ctas} />
      </Reveal>

      <Reveal delay={0.08}>
        <InteractivePanel className="hero-ledger">
          <div className="hero-ledger__frame" aria-hidden="true" />
          <p className="hero-ledger__label">Read This As</p>
          <div className="hero-ledger__list">
            {hero.evidenceStrip.map((item, index) => (
              <div key={item.label} className="hero-ledger__item">
                <span className="hero-ledger__index">0{index + 1}</span>
                <div>
                  <h2>{item.label}</h2>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </InteractivePanel>
      </Reveal>
    </section>
  );
}
