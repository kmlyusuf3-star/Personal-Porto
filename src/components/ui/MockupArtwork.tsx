export type MockupVariant = "nova" | "solara" | "afterglow" | "terra" | "muse" | "freq";

interface MockupArtworkProps {
  variant: MockupVariant;
  title: string;
}

export function MockupArtwork({ variant, title }: MockupArtworkProps) {
  return (
    <div className={"mockup-art mockup-art--" + variant} aria-hidden="true">
      <span className="mockup-art__orbit mockup-art__orbit--one" />
      <span className="mockup-art__orbit mockup-art__orbit--two" />
      <span className="mockup-art__grid" />
      <span className="mockup-art__index hud-mono">YK / VISUAL STUDY</span>
      <span className="mockup-art__edition hud-mono">CONCEPT 2026</span>
      <span className="mockup-art__eyebrow hud-mono">FORM · COLOR · TYPE</span>
      <strong className="mockup-art__title">{title}</strong>
      <span className="mockup-art__caption hud-mono">DUMMY MOCKUP</span>
      <span className="mockup-art__mark" />
    </div>
  );
}
