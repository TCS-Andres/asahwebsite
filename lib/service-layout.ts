/*
  Layout model for the service page template.

  Service bodies are plain markdown, written as H2 sections. To give every
  service page a richer visual rhythm without touching the copy, this module
  reads the shape of each section and sorts its existing blocks into named
  slots: a lead, feature highlights, a numbered step list, research findings,
  H3 subsections, and a closing quote. The words are never rewritten, only
  regrouped so the template can lay them out as cards, a timeline, or an
  evidence band. Everything here is pure and runs at build time.
*/
import type { ServiceSection } from "./content";

/* A "**Title.** body" item from a numbered list. */
export interface ServiceStep {
  title: string;
  body: string;
}

/* An H3 block, with the bold line that sat above it on the source page. */
export interface ServiceSubsection {
  kicker?: string;
  heading: string;
  body: string;
}

/* A bold label followed by one short paragraph, as on the older pages. */
export interface ServiceHighlight {
  title: string;
  body: string;
}

/* One research bullet. A trailing parenthetical citation link is lifted out
   so it can render as a source footer on the card. */
export interface ServiceFinding {
  lead?: string;
  body: string;
  citation?: { label: string; href: string };
}

/* A closing line in the form: As Dr. Culotta puts it, "quote". */
export interface ServiceQuote {
  lead: string;
  text: string;
}

export type ServiceSectionKind = "steps" | "evidence" | "options" | "split";

export interface ServiceSectionModel {
  id: string;
  heading: string;
  kind: ServiceSectionKind;
  kicker?: string;
  lead: string;
  highlights: ServiceHighlight[];
  steps: ServiceStep[];
  findings: ServiceFinding[];
  outro: string;
  subsections: ServiceSubsection[];
  quote?: ServiceQuote;
}

const BOLD_ONLY = /^\*\*([^*]+)\*\*$/;
const H3 = /^### (.+?)\s*$/;
const QUOTE = /^(As Dr\. Culotta (?:puts it|says),)\s*(".+")$/;
const TRAILING_CITATION = /\s*\(\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)\)(\.?)\s*$/;

/* URL safe anchor id for an H2, used by the on this page navigation. */
export function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* Splits markdown on blank lines. Lists in the content are written without
   blank lines between items, so each list stays one block. */
function splitBlocks(markdown: string): string[] {
  return markdown
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function isBoldOnly(block: string): boolean {
  return BOLD_ONLY.test(block);
}

function boldText(block: string): string {
  return BOLD_ONLY.exec(block)?.[1].trim() ?? block;
}

function isOrderedList(block: string): boolean {
  return block.split("\n").every((line) => /^\d+\.\s/.test(line));
}

function isBulletList(block: string): boolean {
  return block.split("\n").every((line) => /^[-*]\s/.test(line));
}

function isPlainParagraph(block: string): boolean {
  return (
    !isBoldOnly(block) &&
    !H3.test(block) &&
    !isOrderedList(block) &&
    !isBulletList(block)
  );
}

/* Splits "**Lead.** rest of the item" into its bold lead and the rest. */
function splitBoldLead(item: string): { lead?: string; rest: string } {
  const match = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(item.trim());
  if (!match) {
    return { rest: item.trim() };
  }
  return { lead: match[1].trim(), rest: match[2].trim() };
}

function parseSteps(block: string): ServiceStep[] {
  return block.split("\n").map((line) => {
    const item = line.replace(/^\d+\.\s+/, "");
    const { lead, rest } = splitBoldLead(item);
    return { title: lead ?? "", body: rest };
  });
}

function parseFindings(block: string): ServiceFinding[] {
  return block.split("\n").map((line) => {
    const item = line.replace(/^[-*]\s+/, "");
    const { lead, rest } = splitBoldLead(item);
    const citation = TRAILING_CITATION.exec(rest);
    if (!citation) {
      return { lead, body: rest };
    }
    return {
      lead,
      body: `${rest.slice(0, citation.index).trimEnd()}${citation[3]}`,
      citation: { label: citation[1], href: citation[2] },
    };
  });
}

export function buildSectionModel(
  section: ServiceSection,
): ServiceSectionModel {
  const blocks = splitBlocks(section.body);

  // Group blocks by H3. A bold-only line directly above an H3 is that
  // subsection's kicker, so it moves down with it.
  const pre: string[] = [];
  const subsections: { kicker?: string; heading: string; blocks: string[] }[] =
    [];
  for (const block of blocks) {
    const h3 = H3.exec(block);
    if (h3) {
      const current =
        subsections.length > 0 ? subsections[subsections.length - 1].blocks : pre;
      const last = current[current.length - 1];
      const kicker = last && isBoldOnly(last) ? boldText(current.pop()!) : undefined;
      subsections.push({ kicker, heading: h3[1], blocks: [] });
    } else if (subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(block);
    } else {
      pre.push(block);
    }
  }

  // A closing "As Dr. Culotta puts it" line becomes a pull quote.
  let quote: ServiceQuote | undefined;
  const tail =
    subsections.length > 0 ? subsections[subsections.length - 1].blocks : pre;
  const quoteMatch = tail.length > 0 ? QUOTE.exec(tail[tail.length - 1]) : null;
  if (quoteMatch) {
    tail.pop();
    quote = { lead: quoteMatch[1], text: quoteMatch[2] };
  }

  // A bold-only first line is the section subtitle on the older pages.
  let kicker: string | undefined;
  if (pre.length > 1 && isBoldOnly(pre[0])) {
    kicker = boldText(pre.shift()!);
  }

  let steps: ServiceStep[] = [];
  let findings: ServiceFinding[] = [];
  let leadBlocks = pre;
  let outroBlocks: string[] = [];

  const stepIndex = pre.findIndex(isOrderedList);
  const findingIndex = /research/i.test(section.heading)
    ? pre.findIndex(isBulletList)
    : -1;

  if (stepIndex >= 0) {
    steps = parseSteps(pre[stepIndex]);
    leadBlocks = pre.slice(0, stepIndex);
    outroBlocks = pre.slice(stepIndex + 1);
  } else if (findingIndex >= 0) {
    findings = parseFindings(pre[findingIndex]);
    leadBlocks = pre.slice(0, findingIndex);
    outroBlocks = pre.slice(findingIndex + 1);
  }

  // Trailing bold label plus paragraph pairs read as feature highlights.
  const highlights: ServiceHighlight[] = [];
  if (steps.length === 0 && findings.length === 0) {
    const working = [...leadBlocks];
    const found: ServiceHighlight[] = [];
    while (
      working.length >= 2 &&
      isBoldOnly(working[working.length - 2]) &&
      isPlainParagraph(working[working.length - 1])
    ) {
      const body = working.pop()!;
      const title = boldText(working.pop()!);
      found.unshift({ title, body });
    }
    if (found.length >= 2) {
      highlights.push(...found);
      leadBlocks = working;
    }
  }

  let kind: ServiceSectionKind = "split";
  if (steps.length > 0) {
    kind = "steps";
  } else if (findings.length > 0) {
    kind = "evidence";
  } else if (subsections.length >= 2) {
    kind = "options";
  }

  return {
    id: slugifyHeading(section.heading),
    heading: section.heading,
    kind,
    kicker,
    lead: leadBlocks.join("\n\n"),
    highlights,
    steps,
    findings,
    outro: outroBlocks.join("\n\n"),
    subsections: subsections.map((sub) => ({
      kicker: sub.kicker,
      heading: sub.heading,
      body: sub.blocks.join("\n\n"),
    })),
    quote,
  };
}
