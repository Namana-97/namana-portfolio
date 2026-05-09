import { Reveal } from "@/components/motion/reveal";
import { InteractivePanel } from "@/components/motion/interactive-panel";
import { LinkCluster } from "@/components/link-cluster";
import { SectionTag } from "@/components/section-tag";
import { contactLinks } from "@/data/portfolio-data";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell section-shell--contact">
      <Reveal>
        <SectionTag index="08" label="Contact" />
        <InteractivePanel className="contact-block">
          <h2>Open to backend software engineering roles, especially ones with systems, platform, or retrieval-heavy work.</h2>
          <p>Email is the best way to reach me.</p>
          <LinkCluster links={contactLinks} />
        </InteractivePanel>
      </Reveal>
    </section>
  );
}
