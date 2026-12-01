// Run with: npm test  (Node strips the TypeScript types of the imported module)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseNewsDescription,
  serializeNewsDescription,
} from "./news-description.ts";

const save = (ops) => JSON.parse(serializeNewsDescription(ops));
const attrsOf = (ops) => save(ops)[0].attributes;

test("size: units become a unitless number", () => {
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "1.1rem" } }]), { size: "17.6" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "1.1em" } }]), { size: "17.6" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "14px" } }]), { size: "14" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "12pt" } }]), { size: "16" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "15" } }]), { size: "15" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { size: "large" } }]), { size: "large" });
});

test("size: anything else is dropped", () => {
  for (const size of ["calc(1rem)", "120%", "var(--s)", "inherit", ""]) {
    assert.equal(attrsOf([{ insert: "a", attributes: { size } }]), undefined, size);
  }
});

test("color/background: always #AARRGGBB uppercase, or dropped", () => {
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { color: "#abc" } }]), { color: "#FFAABBCC" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { color: "#e60000" } }]), { color: "#FFE60000" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { background: "rgb(255, 245, 157)" } }]), { background: "#FFFFF59D" });
  assert.deepEqual(attrsOf([{ insert: "a", attributes: { color: "rgba(255, 0, 0, 0.5)" } }]), { color: "#80FF0000" });
  for (const color of ["transparent", "inherit", "var(--x)", "red", "hsl(0, 100%, 50%)"]) {
    assert.equal(attrsOf([{ insert: "a", attributes: { color } }]), undefined, color);
  }
});

test("allowlist: unknown formats and invalid values are dropped", () => {
  assert.equal(attrsOf([{ insert: "a", attributes: { align: "start" } }]), undefined);
  assert.equal(attrsOf([{ insert: "a", attributes: { script: "sub", code: true } }]), undefined);
  assert.equal(attrsOf([{ insert: "a", attributes: { list: "checked" } }]), undefined);
  assert.equal(attrsOf([{ insert: "a", attributes: { header: 4 } }]), undefined);
  assert.deepEqual(
    attrsOf([{ insert: "a", attributes: { align: "center", list: "bullet", header: 2, link: "https://sektor.app", font: "Helvetica" } }]),
    { align: "center", list: "bullet", header: 2, link: "https://sektor.app", font: "Helvetica" }
  );
});

test("embeds are removed, text and bold are kept", () => {
  const saved = save([
    { insert: "Hola " },
    { insert: { image: "https://example.com/a.png" } },
    { insert: "mundo", attributes: { bold: true, italic: true } },
    { insert: { video: "https://example.com/v.mp4" } },
    { insert: "\n" },
  ]);
  assert.deepEqual(saved, [
    { insert: "Hola " },
    { insert: "mundo", attributes: { bold: true, italic: true } },
    { insert: "\n" },
  ]);
});

test("document always ends with a newline", () => {
  assert.deepEqual(save([{ insert: { image: "x" } }]), [{ insert: "\n" }]);
  assert.deepEqual(save([{ insert: "texto" }]), [{ insert: "texto" }, { insert: "\n" }]);
});

test("app descriptions survive a web round trip unchanged", () => {
  const app = [
    { insert: "Texto", attributes: { color: "#FF666666", bold: true, size: "15" } },
    { insert: " resaltado", attributes: { background: "#FFFFF59D" } },
    { insert: "\n" },
  ];
  assert.deepEqual(save(parseNewsDescription(JSON.stringify(app))), app);
});

test("a broken production description (pasted 1.1rem) is repaired", () => {
  const broken = JSON.stringify([
    { insert: "Caracas.", attributes: { size: "1.1rem", color: "transparent", bold: true } },
    { insert: "\n", attributes: { align: "start" } },
  ]);
  assert.deepEqual(save(parseNewsDescription(broken)), [
    { insert: "Caracas.", attributes: { size: "17.6", bold: true } },
    { insert: "\n" },
  ]);
});
