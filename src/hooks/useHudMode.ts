import { useCallback, useEffect, useState } from "react";

export type HudMode = "OVERDRIVE" | "STEALTH";

function getSavedMode(): HudMode {
  if (typeof window === "undefined") return "STEALTH";
  try {
    return window.localStorage.getItem("yk-hud-mode") === "STEALTH" ? "STEALTH" : "OVERDRIVE";
  } catch {
    return "OVERDRIVE";
  }
}

function getMediaState(query: string, fallback: boolean): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return fallback;
  return window.matchMedia(query).matches;
}

export function useHudMode() {
  const [requestedMode, setRequestedMode] = useState<HudMode>(getSavedMode);
  const [reducedMotion, setReducedMotion] = useState(() => getMediaState("(prefers-reduced-motion: reduce)", true));
  const [mobile, setMobile] = useState(() => getMediaState("(max-width: 760px)", true));
  const locked = reducedMotion || mobile;
  const mode: HudMode = locked ? "STEALTH" : requestedMode;

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const updateReduced = () => setReducedMotion(reducedQuery.matches);
    const updateMobile = () => setMobile(mobileQuery.matches);

    updateReduced();
    updateMobile();
    reducedQuery.addEventListener("change", updateReduced);
    mobileQuery.addEventListener("change", updateMobile);
    return () => {
      reducedQuery.removeEventListener("change", updateReduced);
      mobileQuery.removeEventListener("change", updateMobile);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("yk-hud-mode", requestedMode);
    } catch {
      // Storage can be unavailable in private browsing contexts.
    }
  }, [requestedMode]);

  const toggleMode = useCallback(() => {
    if (locked) return;
    setRequestedMode((current) => current === "OVERDRIVE" ? "STEALTH" : "OVERDRIVE");
  }, [locked]);

  return { mode, locked, mobile, reducedMotion, isOverdrive: mode === "OVERDRIVE", toggleMode };
}
