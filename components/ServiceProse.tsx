import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export type ServiceProseSize = "lg" | "base" | "sm";
export type ServiceProseTone = "light" | "dark";

const sizes: Record<ServiceProseSize, string> = {
  lg: "prose-lg",
  base: "prose-base",
  sm: "prose-sm sm:prose-base",
};

const tones: Record<ServiceProseTone, string> = {
  light:
    "prose-headings:text-forest prose-p:text-ink/80 prose-li:text-ink/80 prose-strong:text-forest prose-a:text-forest prose-a:decoration-terracotta/60 hover:prose-a:text-terracotta hover:prose-a:decoration-terracotta",
  dark: "prose-headings:text-cream prose-p:text-cream/85 prose-li:text-cream/85 prose-strong:text-cream prose-a:text-cream prose-a:decoration-salmon/70 hover:prose-a:decoration-salmon",
};

export interface ServiceProseProps {
  markdown: string;
  size?: ServiceProseSize;
  tone?: ServiceProseTone;
  className?: string;
}

/*
  Markdown renderer for service copy. On light backgrounds links read in forest
  with a terracotta underline, which keeps the brand accent while meeting text
  contrast. On the forest band they read in cream with a salmon underline.
  Bullet lists render as sage check marks (asah-checklist in globals.css).
  Renders nothing for empty markdown.
*/
export function ServiceProse({
  markdown,
  size = "lg",
  tone = "light",
  className = "",
}: ServiceProseProps) {
  if (!markdown.trim()) {
    return null;
  }

  return (
    <div
      className={`asah-checklist prose ${sizes[size]} max-w-none prose-headings:font-display prose-li:my-1.5 prose-strong:font-semibold prose-a:font-medium prose-a:underline prose-a:decoration-2 prose-a:underline-offset-4 prose-a:transition-colors ${tones[tone]} ${className}`.trim()}
    >
      <Markdown remarkPlugins={[remarkGfm]}>{markdown}</Markdown>
    </div>
  );
}
