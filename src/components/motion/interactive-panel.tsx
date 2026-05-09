"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

type InteractivePanelTag = "article" | "div";

interface InteractivePanelProps {
  as?: InteractivePanelTag;
  children: ReactNode;
  className?: string;
}

export function InteractivePanel({
  as = "div",
  children,
  className,
}: InteractivePanelProps) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLElement | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${spotlightX}% ${spotlightY}%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 72%)`;
  const MotionTag = as === "article" ? motion.article : motion.div;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || !panelRef.current) {
      return;
    }

    const bounds = panelRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    spotlightX.set(x * 100);
    spotlightY.set(y * 100);
    rotateY.set((x - 0.5) * 8);
    rotateX.set((0.5 - y) * 8);
  };

  const handlePointerLeave = () => {
    if (reduceMotion) {
      return;
    }

    const spring = {
      type: "spring" as const,
      stiffness: 220,
      damping: 24,
      mass: 0.65,
    };

    animate(rotateX, 0, spring);
    animate(rotateY, 0, spring);
    animate(spotlightX, 50, spring);
    animate(spotlightY, 50, spring);
  };

  return (
    <MotionTag
      ref={panelRef as never}
      className={className ? `${className} interactive-panel` : "interactive-panel"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={
        reduceMotion
          ? undefined
          : {
              x: -7,
              y: -7,
              scale: 1.012,
              rotateZ: -0.35,
              transition: {
                type: "spring",
                stiffness: 280,
                damping: 24,
              },
            }
      }
      style={
        reduceMotion
          ? undefined
          : ({
              "--interactive-spotlight": spotlight,
              transformPerspective: 1200,
              rotateX,
              rotateY,
            } as never)
      }
    >
      <span className="interactive-panel__spotlight" aria-hidden="true" />
      <span className="interactive-panel__wipe" aria-hidden="true" />
      {children}
    </MotionTag>
  );
}
