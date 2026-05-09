"use client";

import { useEffect, useMemo, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { navigation, siteMeta } from "@/data/portfolio-data";

export function SiteHeader() {
  const sectionHrefs = useMemo(() => navigation.map((item) => item.href), []);
  const [activeHref, setActiveHref] = useState(sectionHrefs[0] ?? "#about");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = sectionHrefs
      .map((href) => document.getElementById(href.replace("#", "")))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              right.intersectionRatio - left.intersectionRatio ||
              left.boundingClientRect.top - right.boundingClientRect.top,
          );

        if (visibleEntries[0]) {
          setActiveHref(`#${visibleEntries[0].target.id}`);
        } else if (window.scrollY < 120) {
          setActiveHref(sectionHrefs[0] ?? "#about");
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionHrefs]);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

      setScrollProgress(Math.min(1, Math.max(0, progress)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <header className="site-header">
      <div
        className="site-header__progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className="site-header__inner">
        <a href="#top" className="site-mark" aria-label={`${siteMeta.name} home`}>
          <span className="site-mark__mono">NK</span>
          <span className="site-mark__text">
            <span>{siteMeta.name}</span>
            <span>{siteMeta.location}</span>
          </span>
        </a>

        <div className="site-header__controls">
          <nav className="site-nav" aria-label="Section navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
