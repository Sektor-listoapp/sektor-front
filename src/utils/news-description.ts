// News descriptions are stored as a Quill Delta (JSON array of ops), the same
// format the mobile app (flutter_quill) reads and writes. Older web news were
// saved as plain text with **bold** markers, so those are converted on read.

export type DeltaOp = {
  insert?: unknown;
  attributes?: Record<string, unknown>;
};

const COLOR_ATTRIBUTES = ["color", "background"] as const;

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

export const cssColorToApp = (value: string): string => {
  if (/^#[0-9a-f]{8}$/i.test(value)) return value.toUpperCase();
  const hex6 = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex6) return `#FF${hex6[1]}`.toUpperCase();
  const hex3 = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  if (hex3) return `#FF${hex3[1]}${hex3[1]}${hex3[2]}${hex3[2]}${hex3[3]}${hex3[3]}`.toUpperCase();
  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(value);
  if (rgb) {
    const alpha = rgb[4] === undefined ? 1 : parseFloat(rgb[4]);
    return `#${toHex2(alpha * 255)}${toHex2(+rgb[1])}${toHex2(+rgb[2])}${toHex2(+rgb[3])}`.toUpperCase();
  }
  return value;
};

// The app stores font sizes as bare numbers ("15"); CSS needs a unit.
const appSizeToCss = (value: string) => (/^\d+(\.\d+)?$/.test(value) ? `${value}px` : value);
const cssSizeToApp = (value: string) => value.replace(/^(\d+(\.\d+)?)px$/, "$1");

const mapAttributes = (ops: DeltaOp[], target: "web" | "app"): DeltaOp[] =>
  ops.map((op) => {
    if (!op.attributes) return op;
    const attributes: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(op.attributes)) {
      // Quill can leave a format it could not apply as "": never send that.
      if (value === "" || value === null || value === undefined) continue;
      if (typeof value !== "string") {
        attributes[key] = value;
      } else if ((COLOR_ATTRIBUTES as readonly string[]).includes(key)) {
        attributes[key] = target === "web" ? appColorToCss(value) : cssColorToApp(value);
      } else if (key === "size") {
        attributes[key] = target === "web" ? appSizeToCss(value) : cssSizeToApp(value);
      } else {
        attributes[key] = value;
      }
    }
    return Object.keys(attributes).length
      ? { ...op, attributes }
      : { insert: op.insert };
  });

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
      if (Array.isArray(ops)) return mapAttributes(ops, "web");
    } catch {
      // not JSON: fall through to plain text
    }
  }
  return plainTextToOps(description);
};

// Serializes editor ops the way the app stores them (JSON array, #AARRGGBB colors,
// unitless sizes).
export const serializeNewsDescription = (ops: DeltaOp[]): string =>
  JSON.stringify(mapAttributes(ops, "app"));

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
