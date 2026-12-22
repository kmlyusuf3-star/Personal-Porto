import { useState, type CSSProperties, type PointerEvent, type PropsWithChildren } from "react";
import { motion } from "motion/react";
import type { HudMode } from "../../hooks/useHudMode";

interface SpotlightCardProps extends PropsWithChildren {
  className?: string;
  mode: HudMode;
  as?: "article" | "div";
}

export function SpotlightCard({ children, className = "", mode, as = "article" }: SpotlightCardProps) {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const Component = as === "article" ? motion.article : motion.div;

  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    if (mode !== "OVERDRIVE" || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <Component
      className={`spotlight-card${mode === "OVERDRIVE" ? " spotlight-card--active" : ""}${className ? ` ${className}` : ""}`}
      style={{ "--spot-x": `${pointer.x}%`, "--spot-y": `${pointer.y}%` } as CSSProperties}
      onPointerMove={trackPointer}
      whileHover={mode === "OVERDRIVE" ? { y: -4, transition: { duration: 0.2 } } : undefined}
    >
      {children}
    </Component>
  );
}
