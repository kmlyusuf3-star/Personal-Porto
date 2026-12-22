import type { ReactNode } from "react";
import { motion } from "motion/react";

interface CyberButtonProps {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "outline" | "quiet";
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const motionSettings = {
  whileHover: { y: -2, transition: { duration: 0.18 } },
  whileTap: { scale: 0.97, transition: { duration: 0.12 } },
};

export function CyberButton({
  children,
  href,
  target,
  rel,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  onClick,
  ariaLabel,
}: CyberButtonProps) {
  const classes = `cyber-button cyber-button--${variant}${className ? ` ${className}` : ""}`;
  if (href) {
    return (
      <motion.a
        className={classes}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        {...motionSettings}
      >
        <span>{children}</span>
      </motion.a>
    );
  }
  return (
    <motion.button
      className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      {...motionSettings}
    >
      <span>{children}</span>
    </motion.button>
  );
}
