import { Activity, Minus } from "lucide-react";
import { t, type PortfolioLocale } from "../../data/translations";
import type { HudMode } from "../../hooks/useHudMode";

interface HudModeToggleProps {
  locale: PortfolioLocale;
  mode: HudMode;
  locked: boolean;
  onToggle: () => void;
}

export function HudModeToggle({ locale, mode, locked, onToggle }: HudModeToggleProps) {
  const overdrive = mode === "OVERDRIVE";
  const currentLabel = overdrive ? t(locale, "modeOverdrive") : t(locale, "modeStealth");
  return (
    <button
      type="button"
      className={`hud-mode-toggle${overdrive ? " is-overdrive" : ""}${locked ? " is-locked" : ""}`}
      aria-label={`${t(locale, "modeLabel")}: ${currentLabel}${locked ? ` — ${t(locale, "modeForced")}` : ""}`}
      aria-pressed={overdrive}
      aria-disabled={locked}
      title={locked ? t(locale, "modeForced") : `${t(locale, "modeLabel")}: ${currentLabel}`}
      onClick={onToggle}
    >
      <span className="hud-mode-toggle__icon" aria-hidden="true">
        {overdrive ? <Activity size={15} /> : <Minus size={15} />}
      </span>
      <span className="hud-mode-toggle__copy">
        <span>{t(locale, "modeLabel")}</span>
        <strong>{currentLabel}</strong>
      </span>
      <span className="hud-mode-toggle__dot" aria-hidden="true" />
    </button>
  );
}
