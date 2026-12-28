import fs from "node:fs";
import path from "node:path";

const escapeXml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

export function renderPreviewSvg(project) {
  const width = project.output.width;
  const height = project.output.height;
  const scene = project.scenes[0];
  const caption = project.subtitles[0]?.text ?? "";

  // A deliberately simple, dependency-free geometric scene preview.
  const scale = Math.min(width / 720, height / 1280);
  const fontSize = Math.round(25 * scale);
  const safeBottom = Math.round(height * 0.08);
  const captionY = height - safeBottom - Math.round(22 * scale);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <title>${escapeXml(project.name)} - PS2 scene preview</title>
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#52677b"/><stop offset="1" stop-color="#a6a18b"/></linearGradient>
    <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#777365"/><stop offset="1" stop-color="#292e35"/></linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="#111820"/>
  <rect x="0" y="0" width="${width}" height="${height * 0.58}" fill="url(#sky)"/>
  <path d="M0 ${height * 0.27} L${width * 0.5} ${height * 0.43} L${width} ${height * 0.27} L${width} ${height * 0.58} L0 ${height * 0.58}Z" fill="#414b55"/>
  <path d="M0 ${height * 0.58} L${width * 0.5} ${height * 0.43} L${width} ${height * 0.58} L${width} ${height} L0 ${height}Z" fill="url(#floor)"/>
  <path d="M${width * 0.5} ${height * 0.43} L${width * 0.5} ${height} M0 ${height * 0.72} L${width} ${height * 0.72} M0 ${height * 0.86} L${width} ${height * 0.86}" stroke="#a49b82" stroke-opacity=".22" stroke-width="2"/>
  <ellipse cx="${width * 0.5}" cy="${height * 0.79}" rx="${width * 0.2}" ry="${height * 0.035}" fill="#090d12" opacity=".65" filter="url(#soft)"/>
  <g transform="translate(${width * 0.5} ${height * 0.53})">
    <path d="M-58 12 L-43 -72 L-7 -88 L34 -70 L55 12 L35 28 L-37 28Z" fill="#263c4b"/>
    <path d="M-43 -72 L-7 -88 L-7 8 L-58 12Z" fill="#496273"/>
    <path d="M-7 -88 L34 -70 L55 12 L-7 8Z" fill="#314d5c"/>
    <path d="M-30 -90 L-25 -130 L18 -132 L29 -89Z" fill="#b88c68"/>
    <path d="M-25 -130 L-15 -151 L18 -148 L29 -89 L-7 -88Z" fill="#d0a27a"/>
    <path d="M-17 -119 L-11 -118 M9 -118 L15 -119" stroke="#252525" stroke-width="5" stroke-linecap="square"/>
    <path d="M-8 -99 L9 -98" stroke="#6d4038" stroke-width="3"/>
    <path d="M-38 20 L-46 105 L-12 105 L-4 25 M15 25 L26 105 L58 105 L42 17" fill="#202b38"/>
    <path d="M-46 105 L-52 119 L-4 119 L-7 105 M26 105 L21 119 L66 119 L58 105" fill="#161b22"/>
  </g>
  <rect x="0" y="${height * 0.91}" width="${width}" height="${height * 0.09}" fill="#080b10" opacity=".78"/>
  <text x="${width / 2}" y="${captionY}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="#fff" stroke="#101318" stroke-width="3" paint-order="stroke">${escapeXml(caption)}</text>
  <text x="20" y="34" font-family="monospace" font-size="16" fill="#e6e0ce" opacity=".8">PS2 STYLE / ${escapeXml(scene.id)}</text>
  <rect x="8" y="8" width="${width - 16}" height="${height - 16}" fill="none" stroke="#d6c8a5" stroke-opacity=".25" stroke-width="2"/>
</svg>`;
}

export function writePreview(project, outputPath) {
  const absolutePath = path.resolve(outputPath);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  fs.writeFileSync(absolutePath, renderPreviewSvg(project), "utf8");
  return absolutePath;
}
