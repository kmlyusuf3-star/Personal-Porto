import type { ReactNode } from "react";

interface LocalizedCopyProps {
  text: string;
  highlightClassName?: string;
}

export function LocalizedCopy({ text, highlightClassName = "copy-highlight" }: LocalizedCopyProps) {
  const parts = text.split(/(<span>[\s\S]*?<\/span>|<em>[\s\S]*?<\/em>)/g);
  const content: ReactNode[] = parts.map((part, index) => {
    if (part.startsWith("<span>") && part.endsWith("</span>")) {
      return <span key={index} className={highlightClassName}>{part.slice(6, -7)}</span>;
    }
    if (part.startsWith("<em>") && part.endsWith("</em>")) {
      return <em key={index} className={highlightClassName}>{part.slice(4, -5)}</em>;
    }
    return part;
  });
  return <>{content}</>;
}
