import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderPreviewSvg } from "../src/preview.js";

const project = JSON.parse(readFileSync(new URL("../examples/first-video/project.json", import.meta.url)));

test("preview creates a portrait SVG with PS2 scene geometry", () => {
  const svg = renderPreviewSvg(project);
  assert.match(svg, /<svg[^>]+width="720"[^>]+height="1280"/);
  assert.match(svg, /PS2 STYLE/);
  assert.match(svg, /Welcome to the/);
  assert.match(svg, /<path/);
});

test("preview escapes subtitle text before embedding it", () => {
  const altered = structuredClone(project);
  altered.subtitles[0].text = "<script>alert(1)</script>";
  const svg = renderPreviewSvg(altered);
  assert.match(svg, /&lt;script&gt;/);
  assert.doesNotMatch(svg, /<script>/);
});
