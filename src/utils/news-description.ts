// News descriptions are stored as a Quill Delta (JSON array of ops), the same
// format the mobile app (flutter_quill) reads and writes. Older web news were
// saved as plain text with **bold** markers, so those are converted on read.

export type DeltaOp = {
  insert?: unknown;
  attributes?: Record<string, unknown>;
};

const toHex2 = (n: number) =>
  Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");

// flutter_quill stores colors as #AARRGGBB; CSS reads 8 digits as #RRGGBBAA,
// so "#FF000000" (opaque black in the app) would render as transparent red.
export const appColorToCss = (value: string): string => {
  const argb = /^#([0-9a-f]{2})([0-9a-f]{6})$/i.exec(value);
  if (!argb) return value;
  const [, alpha, rgb] = argb;
  if (alpha.toLowerCase() === "ff") return `#${rgb}`;
  const r = parseInt(rgb.slice(0, 2), 16);
  const g = parseInt(rgb.slice(2, 4), 16);
  const b = parseInt(rgb.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${(parseInt(alpha, 16) / 255).toFixed(2)})`;
};

// Converts a CSS color to flutter_quill's "#AARRGGBB", or null when it cannot:
// flutter_quill throws "Color code not supported" on anything else, and the
// app then shows the news detail as a grey box.
export const cssColorToApp = (value: string): string | null => {
  const v = value.trim();
  const hex8 = /^#([0-9a-f]{6})([0-9a-f]{2})$/i.exec(v); // CSS order: RRGGBBAA
  if (hex8) return `#${hex8[2]}${hex8[1]}`.toUpperCase();
  const hex6 = /^#([0-9a-f]{6})$/i.exec(v);
  if (hex6) return `#FF${hex6[1]}`.toUpperCase();
  const hex3 = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(v);
  if (hex3) return `#FF${hex3[1]}${hex3[1]}${hex3[2]}${hex3[2]}${hex3[3]}${hex3[3]}`.toUpperCase();
  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(v);
  if (rgb) {
    const alpha = rgb[4] === undefined ? 1 : parseFloat(rgb[4]);
    return `#${toHex2(alpha * 255)}${toHex2(+rgb[1])}${toHex2(+rgb[2])}${toHex2(+rgb[3])}`.toUpperCase();
  }
  return null; // transparent, inherit, var(), names, hsl()...
};

// The app stores font sizes as bare numbers ("15"); CSS needs a unit.
const appSizeToCss = (value: string) => (/^\d+(\.\d+)?$/.test(value) ? `${value}px` : value);

const NAMED_SIZES = new Set(["small", "large", "huge"]);
const formatNumber = (n: number) => String(Math.round(n * 100) / 100);

// Size as flutter_quill reads it: a unitless number or small/large/huge.
// Anything else (%, calc(), var(), inherit) returns null and is dropped.
export const cssSizeToApp = (value: string): string | null => {
  const v = value.trim().toLowerCase();
  if (NAMED_SIZES.has(v)) return v;
  const match = /^(\d+(?:\.\d+)?)(px|rem|em|pt)?$/.exec(v);
  if (!match) return null;
  const n = parseFloat(match[1]);
  const factor = { px: 1, rem: 16, em: 16, pt: 4 / 3 }[match[2] ?? "px"] ?? 1;
  const px = n * factor;
  return px > 0 ? formatNumber(px) : null;
};

const BOOLEAN_FORMATS = new Set(["bold", "italic", "underline", "strike"]);
const ALLOWED_LISTS = new Set(["bullet", "ordered"]);
const ALLOWED_ALIGNS = new Set(["left", "center", "right", "justify"]);
const ALLOWED_HEADERS = new Set([1, 2, 3]);

// Keeps only what the app's editor can draw, in the format it expects.
const sanitizeAttributeForApp = (key: string, value: unknown): unknown => {
  if (BOOLEAN_FORMATS.has(key)) return value === true ? true : undefined;
  if (typeof value !== "string" && key !== "header") return undefined;
  switch (key) {
    case "color":
    case "background":
      return cssColorToApp(value as string) ?? undefined;
    case "size":
      return cssSizeToApp(value as string) ?? undefined;
    case "font":
    case "link":
      return (value as string).trim() || undefined;
    case "header": {
      const level = Number(value);
      return ALLOWED_HEADERS.has(level) ? level : undefined;
    }
    case "list":
      return ALLOWED_LISTS.has(value as string) ? value : undefined;
    case "align":
      return ALLOWED_ALIGNS.has(value as string) ? value : undefined;
    default:
      return undefined; // not in the allowlist
  }
};

const toWebOps = (ops: DeltaOp[]): DeltaOp[] =>
  ops.map((op) => {
    if (!op.attributes) return op;
    const attributes: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(op.attributes)) {
      if (value === "" || value === null || value === undefined) continue;
      if (typeof value === "string" && (key === "color" || key === "background")) {
        attributes[key] = appColorToCss(value);
      } else if (typeof value === "string" && key === "size") {
        attributes[key] = appSizeToCss(value);
      } else {
        attributes[key] = value;
      }
    }
    return Object.keys(attributes).length ? { ...op, attributes } : { insert: op.insert };
  });

// What gets saved: text inserts only (pasted images/videos/formulas are dropped)
// and allowlisted attributes in flutter_quill's format.
const toAppOps = (ops: DeltaOp[]): DeltaOp[] => {
  const result: DeltaOp[] = [];
  for (const op of ops) {
    if (typeof op.insert !== "string" || op.insert === "") continue;
    const attributes: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(op.attributes ?? {})) {
      const clean = sanitizeAttributeForApp(key, value);
      if (clean !== undefined) attributes[key] = clean;
    }
    result.push(
      Object.keys(attributes).length
        ? { insert: op.insert, attributes }
        : { insert: op.insert }
    );
  }
  // flutter_quill requires the document to end with a newline.
  const last = result[result.length - 1];
  if (!last || !(last.insert as string).endsWith("\n")) result.push({ insert: "\n" });
  return result;
};

// Legacy web text: "**bold**" markers become bold ops.
const plainTextToOps = (text: string): DeltaOp[] => {
  const ops: DeltaOp[] = [];
  text.split(/(\*\*[^*]+\*\*)/g).forEach((part) => {
    if (!part) return;
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    ops.push(bold ? { insert: bold[1], attributes: { bold: true } } : { insert: part });
  });
  const last = ops[ops.length - 1];
  if (!last || typeof last.insert !== "string" || !last.insert.endsWith("\n")) {
    ops.push({ insert: "\n" });
  }
  return ops;
};

// Parses a stored description into ops with CSS colors, ready for Quill on the web.
export const parseNewsDescription = (
  description: string | null | undefined
): DeltaOp[] => {
  if (!description) return [{ insert: "\n" }];
  const trimmed = description.trim();
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const ops = Array.isArray(parsed) ? parsed : parsed?.ops;
      if (Array.isArray(ops)) return toWebOps(ops);
    } catch {
      // not JSON: fall through to plain text
    }
  }
  return plainTextToOps(description);
};

// Serializes editor ops the way the app stores them (JSON array, #AARRGGBB colors,
// unitless sizes).
export const serializeNewsDescription = (ops: DeltaOp[]): string =>
  JSON.stringify(toAppOps(ops));

export const newsDescriptionToText = (ops: DeltaOp[]): string =>
  ops.map((op) => (typeof op.insert === "string" ? op.insert : "")).join("");

// The app stores free-form `font` and `size` values (e.g. "Helvetica, Arial",
// "15"); Quill's defaults only accept a few names and would drop them on edit.
// Inline-style attributors without a whitelist keep them as they are.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const registerAppFormats = (QuillClass: any) => {
  const size = QuillClass.import("attributors/style/size");
  const font = QuillClass.import("attributors/style/font");
  size.whitelist = null;
  font.whitelist = null;
  QuillClass.register({ "formats/size": size, "formats/font": font }, true);
};
