import type { PropsWithChildren } from "react";
import type { HudMode } from "../../hooks/useHudMode";

interface HudFrameProps extends PropsWithChildren {
  mode: HudMode;
}

export function HudFrame({ children, mode }: HudFrameProps) {
  return (
    <div className={`hud-frame hud-frame--${mode.toLowerCase()}`}>
      <div className="hud-frame__scanlines" aria-hidden="true" />
      <div className="hud-frame__edge hud-frame__edge--left" aria-hidden="true" />
      <div className="hud-frame__edge hud-frame__edge--right" aria-hidden="true" />
      {children}
    </div>
  );
}
