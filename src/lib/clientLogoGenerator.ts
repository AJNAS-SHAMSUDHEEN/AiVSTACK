import type { ClientLogo } from "@/lib/firebase/clients";

export type TypographyLogoStyleId =
  | "geometric"
  | "monogram"
  | "editorial"
  | "frame"
  | "capsule"
  | "accent";

export type TypographyFontId =
  | "black"
  | "condensed"
  | "geometric"
  | "italic"
  | "wide"
  | "slab"
  | "mono";

export interface TypographyLogoPreset {
  id: TypographyLogoStyleId;
  label: string;
  description: string;
}

export interface TypographyFontOption {
  id: TypographyFontId;
  label: string;
  fontFamily: string;
  fontWeight: string;
  fontStyle: "normal" | "italic";
  trackingBoost: number;
}

export const TYPOGRAPHY_FONT_OPTIONS: TypographyFontOption[] = [
  {
    id: "black",
    label: "Ultra Black",
    fontFamily: "'Arial Black', 'Segoe UI Black', 'Roboto Black', Impact, sans-serif",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 1,
  },
  {
    id: "condensed",
    label: "Tall Condensed",
    fontFamily: "Impact, 'Arial Narrow', 'Roboto Condensed', 'Helvetica Neue', sans-serif",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 2.5,
  },
  {
    id: "geometric",
    label: "Geometric Bold",
    fontFamily: "'Trebuchet MS', 'Segoe UI', Roboto, sans-serif",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 2.5,
  },
  {
    id: "italic",
    label: "Bold Italic",
    fontFamily: "'Arial Black', 'Segoe UI Black', Impact, sans-serif",
    fontWeight: "900",
    fontStyle: "italic",
    trackingBoost: 1.2,
  },
  {
    id: "wide",
    label: "Wide Block",
    fontFamily: "Verdana, Tahoma, 'Segoe UI', sans-serif",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 3,
  },
  {
    id: "slab",
    label: "Heavy Serif",
    fontFamily: "Rockwell, Georgia, 'Times New Roman', serif",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 2.5,
  },
  {
    id: "mono",
    label: "Tech Mono",
    fontFamily: "Consolas, 'Cascadia Mono', 'Courier New', monospace",
    fontWeight: "900",
    fontStyle: "normal",
    trackingBoost: 2,
  },
];

export const TYPOGRAPHY_LOGO_PRESETS: TypographyLogoPreset[] = [
  {
    id: "geometric",
    label: "Modern Bold",
    description: "Bold wordmark with indigo & cyan accent bars",
  },
  {
    id: "monogram",
    label: "Monogram Badge",
    description: "Dark emblem tile + heavy bold initials",
  },
  {
    id: "capsule",
    label: "Dark Capsule",
    description: "High-contrast dark pill with crisp white lettering",
  },
  {
    id: "accent",
    label: "Heavy Underline",
    description: "Oversized wordmark over a cyan-indigo bar",
  },
  {
    id: "editorial",
    label: "Two-Tone Split",
    description: "Split ink & indigo bold typography",
  },
  {
    id: "frame",
    label: "Minimal Frame",
    description: "Chunky outline box with bold wordmark",
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function encodeSvgDataUrl(svg: string): string {
  if (typeof Buffer !== "undefined") {
    return `data:image/svg+xml;base64,${Buffer.from(svg, "utf-8").toString("base64")}`;
  }
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

function getFontConfig(fontId: TypographyFontId): TypographyFontOption {
  return (
    TYPOGRAPHY_FONT_OPTIONS.find((f) => f.id === fontId) ?? TYPOGRAPHY_FONT_OPTIONS[0]
  );
}

export function deriveShortLetters(clientName: string): string {
  const cleaned = clientName
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim();
  if (!cleaned) return "AIV";
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const initials = words.map((w) => w[0]).join("").toUpperCase();
    return initials.slice(0, 4);
  }
  return words[0].slice(0, 4).toUpperCase();
}

export function buildTypographyLogoDataUrl(
  rawText: string,
  style: TypographyLogoStyleId,
  subtitle = "",
  fontId: TypographyFontId = "black"
): string {
  const letters = (rawText.trim() || "AIV").slice(0, 12).toUpperCase();
  const safeLetters = escapeXml(letters);
  const safeSub = escapeXml(subtitle.trim().slice(0, 22).toUpperCase());
  const font = getFontConfig(fontId);
  const ff = escapeXml(font.fontFamily);
  const fw = font.fontWeight;
  const fs = font.fontStyle;
  const ls = font.trackingBoost;

  let svg = "";

  if (style === "geometric") {
    const fontSize = letters.length <= 4 ? 40 : letters.length <= 7 ? 31 : 23;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <rect x="26" y="30" width="9" height="40" rx="4.5" fill="#4338CA"/>
  <rect x="39" y="40" width="6" height="30" rx="3" fill="#22D3EE"/>
  <text x="58" y="61" font-family="${ff}" font-size="${fontSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls}" fill="#0B1020">${safeLetters}</text>
  ${safeSub ? `<text x="59" y="80" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="10" font-weight="700" letter-spacing="2.4" fill="#556077">${safeSub}</text>` : ""}
</svg>`;
  } else if (style === "monogram") {
    const badgeChars = escapeXml(letters.slice(0, 2));
    const wordSize = letters.length <= 5 ? 32 : 22;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <rect x="22" y="19" width="62" height="62" rx="16" fill="#0B1020"/>
  <text x="53" y="60" text-anchor="middle" font-family="${ff}" font-size="27" font-weight="${fw}" font-style="${fs}" letter-spacing="0.5" fill="#22D3EE">${badgeChars}</text>
  <text x="98" y="59" font-family="${ff}" font-size="${wordSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls}" fill="#0B1020">${safeLetters}</text>
  ${safeSub ? `<text x="99" y="76" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="9.5" font-weight="700" letter-spacing="2" fill="#4338CA">${safeSub}</text>` : ""}
</svg>`;
  } else if (style === "capsule") {
    const fontSize = letters.length <= 4 ? 36 : letters.length <= 7 ? 27 : 20;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <rect x="28" y="16" width="264" height="68" rx="34" fill="#0B1020"/>
  <circle cx="58" cy="50" r="6" fill="#22D3EE"/>
  <text x="168" y="${safeSub ? "54" : "61"}" text-anchor="middle" font-family="${ff}" font-size="${fontSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls + 1}" fill="#FFFFFF">${safeLetters}</text>
  ${safeSub ? `<text x="168" y="72" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="9" font-weight="700" letter-spacing="2.4" fill="#22D3EE">${safeSub}</text>` : ""}
</svg>`;
  } else if (style === "accent") {
    const fontSize = letters.length <= 4 ? 46 : letters.length <= 7 ? 35 : 26;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <defs>
    <linearGradient id="barGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4338CA"/>
      <stop offset="100%" stop-color="#22D3EE"/>
    </linearGradient>
  </defs>
  <text x="160" y="59" text-anchor="middle" font-family="${ff}" font-size="${fontSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls}" fill="#0B1020">${safeLetters}</text>
  <rect x="76" y="70" width="168" height="6" rx="3" fill="url(#barGrad)"/>
  ${safeSub ? `<text x="160" y="90" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="9" font-weight="700" letter-spacing="2.6" fill="#556077">${safeSub}</text>` : ""}
</svg>`;
  } else if (style === "editorial") {
    const splitAt = Math.max(1, Math.floor(letters.length / 2));
    const firstHalf = escapeXml(letters.slice(0, splitAt));
    const secondHalf = escapeXml(letters.slice(splitAt));
    const fontSize = letters.length <= 4 ? 44 : letters.length <= 7 ? 33 : 24;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <text x="160" y="60" text-anchor="middle" font-family="${ff}" font-size="${fontSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls + 1}">
    <tspan fill="#0B1020">${firstHalf}</tspan><tspan fill="#4338CA">${secondHalf}</tspan>
  </text>
  <line x1="86" y1="74" x2="234" y2="74" stroke="#6366F1" stroke-width="2.5" stroke-opacity="0.4"/>
  ${safeSub ? `<text x="160" y="89" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="9" font-weight="700" letter-spacing="2.5" fill="#556077">${safeSub}</text>` : ""}
</svg>`;
  } else {
    const fontSize = letters.length <= 4 ? 34 : letters.length <= 7 ? 25 : 19;
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">
  <rect x="40" y="19" width="240" height="62" rx="14" fill="none" stroke="#0B1020" stroke-width="3.5"/>
  <circle cx="62" cy="50" r="5.5" fill="#4338CA"/>
  <text x="168" y="60" text-anchor="middle" font-family="${ff}" font-size="${fontSize}" font-weight="${fw}" font-style="${fs}" letter-spacing="${ls + 1.5}" fill="#0B1020">${safeLetters}</text>
</svg>`;
  }

  return encodeSvgDataUrl(svg);
}

export const SAMPLE_CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "sample-nova",
    name: "Nova Labs (Sample)",
    logoUrl: buildTypographyLogoDataUrl("NOVA", "geometric", "DIGITAL SYSTEMS", "black"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:05:00.000Z",
    updatedAt: "2026-12-31T00:05:00.000Z",
  },
  {
    id: "sample-krm",
    name: "KRM Traders (Sample)",
    logoUrl: buildTypographyLogoDataUrl("KRM", "monogram", "RETAIL GROUP", "condensed"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:04:00.000Z",
    updatedAt: "2026-12-31T00:04:00.000Z",
  },
  {
    id: "sample-apex",
    name: "Apex Build (Sample)",
    logoUrl: buildTypographyLogoDataUrl("APEX", "capsule", "ENGINEERING", "geometric"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:03:00.000Z",
    updatedAt: "2026-12-31T00:03:00.000Z",
  },
  {
    id: "sample-vtx",
    name: "VTX Studio (Sample)",
    logoUrl: buildTypographyLogoDataUrl("VTX", "accent", "", "italic"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:02:00.000Z",
    updatedAt: "2026-12-31T00:02:00.000Z",
  },
  {
    id: "sample-orb",
    name: "Orbit Care (Sample)",
    logoUrl: buildTypographyLogoDataUrl("ORBIT", "editorial", "HEALTHCARE", "slab"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:01:00.000Z",
    updatedAt: "2026-12-31T00:01:00.000Z",
  },
  {
    id: "sample-arc",
    name: "ARC Ventures (Sample)",
    logoUrl: buildTypographyLogoDataUrl("ARC", "frame", "VENTURES", "wide"),
    websiteUrl: "",
    published: true,
    createdAt: "2026-12-31T00:00:00.000Z",
    updatedAt: "2026-12-31T00:00:00.000Z",
  },
];
