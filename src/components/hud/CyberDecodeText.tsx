import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { HudMode } from "../../hooks/useHudMode";

interface CyberDecodeTextProps {
  children: string;
  mode: HudMode;
  className?: string;
}

const GLYPHS = "01<>/{}[]#%+=░▒▓";

export function CyberDecodeText({ children, mode, className }: CyberDecodeTextProps) {
  const [displayText, setDisplayText] = useState(children);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayText(children);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [children]);

  const decode = () => {
    if (mode !== "OVERDRIVE") return;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    let frame = 0;
    const totalFrames = 16;
    const step = () => {
      frame += 1;
      const settled = Math.floor((frame / totalFrames) * children.length);
      const result = Array.from(children).map((character, index) => {
        if (character === " " || character === ".") return character;
        if (index < settled) return character;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }).join("");
      setDisplayText(result);
      if (frame < totalFrames) frameRef.current = requestAnimationFrame(step);
      else setDisplayText(children);
    };
    frameRef.current = requestAnimationFrame(step);
  };

  return (
    <motion.span
      className={className}
      aria-label={children}
      initial={mode === "OVERDRIVE" ? { opacity: 0, y: 12 } : false}
      whileInView={mode === "OVERDRIVE" ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.65 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={decode}
    >
      <span aria-hidden="true">{displayText}</span>
    </motion.span>
  );
}
