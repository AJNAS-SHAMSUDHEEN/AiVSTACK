export type ResourceType = "prompt" | "pdf" | "file" | "link";

export interface ResourceScriptItem {
  title: string;
  content: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  titleMl: string;
  slug: string;
  summary: string;
  summaryMl: string;
  type: ResourceType;
  tag: string;
  keyword: string;
  guide?: string;
  steps: string[];
  content: string;
  scripts?: ResourceScriptItem[];
  fileUrl: string;
  linkUrl: string;
  note: string;
  reelUrl: string;
  coverImageUrl: string;
  published: boolean;
  pinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

export const DEFAULT_SEED_RESOURCE: ResourceItem = {
  id: "home-tour",
  title: "House Plan to Home Tour",
  titleMl: "വീടിന്റെ പ്ലാൻ ഹോം ടൂർ ആക്കാം",
  slug: "home-tour",
  summary:
    "Turn any 2D house plan image into an interactive 3D walkthrough simulation you can explore directly on your phone.",
  summaryMl:
    "നിങ്ങളുടെ വീടിന്റെ 2D പ്ലാൻ ഫോട്ടോ ഉപയോഗിച്ച് ഫോണിൽ തന്നെ കാണാവുന്ന ഹോം ടൂർ സിമുലേഷൻ ഉണ്ടാക്കാം.",
  type: "prompt",
  tag: "AI Simulation",
  keyword: "TOUR",
  guide: "",
  steps: [
    "Copy the prompt",
    "Paste it in Claude and attach your house plan image",
    "Open the HTML file Claude gives you on your phone",
  ],
  content: "PASTE_HOME_TOUR_PROMPT_HERE",
  scripts: [],
  fileUrl: "",
  linkUrl: "",
  note: "This is a simulation to understand the layout, not an exact architectural drawing.",
  reelUrl: "",
  coverImageUrl: "",
  published: true,
  pinned: false,
  createdAt: "2026-12-17T00:00:00.000Z",
  updatedAt: "2026-12-17T00:00:00.000Z",
};

/**
 * Sorts pinned resources first, then orders each group newest-first by createdAt.
 */
export function sortResources(items: ResourceItem[]): ResourceItem[] {
  return [...items].sort((a, b) => {
    const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    if (pinDiff !== 0) return pinDiff;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

/**
 * Returns normalized named scripts for prompt/script resources,
 * keeping backward compatibility with legacy single-`content` items.
 */
export function getResourceScripts(resource: ResourceItem): ResourceScriptItem[] {
  const fromArray = Array.isArray(resource.scripts)
    ? resource.scripts
        .filter((s) => s && typeof s.content === "string" && s.content.trim().length > 0)
        .map((s, idx) => ({
          title: (s.title || "").trim() || `Script ${idx + 1}`,
          content: s.content,
        }))
    : [];

  if (fromArray.length > 0) {
    return fromArray;
  }

  if (resource.content && resource.content.trim().length > 0) {
    return [
      {
        title: resource.title?.trim() || "Prompt / Script",
        content: resource.content,
      },
    ];
  }

  return [];
}

export function slugifyResourceTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

/**
 * Ensures stored URLs use safe protocols only (blocking javascript:, data:, etc.)
 */
export function getSafeUrl(rawUrl?: string | null): string {
  if (!rawUrl) return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export function getResourceCtaLabel(type: ResourceType): string {
  switch (type) {
    case "prompt":
      return "Get prompt";
    case "pdf":
      return "Download PDF";
    case "file":
      return "Download file";
    case "link":
      return "Open link";
    default:
      return "Open resource";
  }
}

export function getResourceTypeLabel(type: ResourceType): string {
  switch (type) {
    case "prompt":
      return "Prompt";
    case "pdf":
      return "PDF";
    case "file":
      return "File";
    case "link":
      return "Link";
    default:
      return "Resource";
  }
}
