import { EXCLUDED_PREFIXES } from "@/lib/analytics-config";

/**
 * Where a visitor came from, attached to schedule and contact requests so the team can
 * see which inquiries came from Google Ads, Google search, social media, and so
 * on.
 *
 * Only the source, any campaign tags, the landing page path, and a date are kept.
 * The ad click ID itself is never stored, and nothing a visitor types is read.
 * Everything stays in this browser until the visitor sends a form.
 *
 * "This visit" lives in sessionStorage. The very first visit is kept in
 * localStorage for 90 days, so a patient who found the practice through an ad
 * and came back later by typing the address still shows the original source.
 */

type Source = {
  source: string;
  campaign?: string;
  keyword?: string;
  landing: string;
  date: string; // YYYY-MM-DD
};

const VISIT_KEY = "asah-visit-source";
const FIRST_KEY = "asah-first-visit-source";
const FIRST_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const AD_CLICK_IDS = ["gclid", "gbraid", "wbraid"];

const REFERRERS: Array<[RegExp, string]> = [
  [/(^|\.)gemini\.google\./, "Gemini"],
  [/(^|\.)google\./, "Google search or Google Maps"],
  [/(^|\.)bing\.com$/, "Bing search"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo search"],
  [/(^|\.)yahoo\.com$/, "Yahoo search"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$/, "Facebook"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)pinterest\./, "Pinterest"],
  [/(^|\.)youtube\.com$/, "YouTube"],
  [/(^|\.)linkedin\.com$/, "LinkedIn"],
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)copilot\.microsoft\.com$/, "Microsoft Copilot"],
];

const clip = (value: string | null, max = 100) =>
  value ? value.trim().slice(0, max) : undefined;

const bareHost = (host: string) => host.toLowerCase().replace(/^www\./, "");

/** The landing path, never a query string, and never a page excluded from tracking. */
function safePath(pathname: string): string {
  const excluded = EXCLUDED_PREFIXES.find((prefix) => pathname.startsWith(prefix));
  return (excluded ?? pathname).slice(0, 120);
}

/** Classifies the current page load, or returns null for a move within the site. */
function classify(url: URL, referrer: string): Omit<Source, "landing" | "date"> | null {
  const params = url.searchParams;
  const utmSource = clip(params.get("utm_source"));
  const campaign = clip(params.get("utm_campaign"));
  const keyword = clip(params.get("utm_term"));
  const fromGoogleAds = AD_CLICK_IDS.some((key) => params.has(key));

  if (fromGoogleAds) return { source: "Google Ads", campaign, keyword };
  if (utmSource) {
    const medium = clip(params.get("utm_medium"));
    return { source: medium ? `${utmSource} / ${medium}` : utmSource, campaign, keyword };
  }
  if (params.has("msclkid")) return { source: "Microsoft Ads" };
  if (params.has("fbclid")) return { source: "Facebook or Instagram link" };

  if (!referrer) {
    return { source: "Direct (typed the address, a bookmark, or a link in an app, text, or email)" };
  }
  let host: string;
  try {
    host = bareHost(new URL(referrer).hostname);
  } catch {
    return null;
  }
  if (host === bareHost(url.hostname)) return null;
  const match = REFERRERS.find(([pattern]) => pattern.test(host));
  return { source: match ? match[1] : `Another website: ${host}` };
}

function read(storage: Storage, key: string): (Source & { savedAt?: number }) | null {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(storage: Storage, key: string, value: object) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {}
}

/** Records where this visit came from. Call on every page load and route change. */
export function recordVisitSource() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  const found = classify(url, document.referrer);
  if (!found) return;

  const record: Source = {
    ...found,
    landing: safePath(url.pathname),
    date: new Date().toISOString().slice(0, 10),
  };

  // Keep the first source of this visit, unless a new ad or tagged link click
  // brings the visitor back in the same tab.
  const current = read(sessionStorage, VISIT_KEY);
  const tagged = record.source === "Google Ads" || Boolean(record.campaign);
  if (!current || (tagged && record.source !== current.source)) {
    write(sessionStorage, VISIT_KEY, record);
  }

  const first = read(localStorage, FIRST_KEY);
  if (!first || !first.savedAt || Date.now() - first.savedAt > FIRST_TTL_MS) {
    write(localStorage, FIRST_KEY, { ...record, savedAt: Date.now() });
  }
}

const describe = (s: Source) =>
  [
    s.source,
    s.campaign && `campaign: ${s.campaign}`,
    s.keyword && `keyword: ${s.keyword}`,
  ]
    .filter(Boolean)
    .join(", ");

/** Fields to add to a form submission email. */
export function visitSourceFields(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const visit = read(sessionStorage, VISIT_KEY);
  const first = read(localStorage, FIRST_KEY);
  const fields: Record<string, string> = {
    visit_source: visit ? describe(visit) : "Not recorded",
    landing_page: visit?.landing ?? "Not recorded",
  };
  if (first && (!visit || first.source !== visit.source || first.date !== visit.date)) {
    fields.first_visit = `${describe(first)}, landed on ${first.landing}, ${first.date}`;
  }
  return fields;
}
