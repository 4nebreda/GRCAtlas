// Genera public/checklist/*.pdf a partir de content/checklist-ai-act-cra.*.md
// Uso: node utils/build-checklist.mjs
// Necesita Playwright con Chromium, que no es dependencia del proyecto:
//   npm install --no-save playwright && npx playwright install chromium
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { marked } from "marked";

const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = new URL("../", import.meta.url);
const LANGS = { es: "Checklist AI Act y CRA | GRC Atlas", en: "AI Act and CRA checklist | GRC Atlas" };

const CSS = `
  @page { size: A4; margin: 11mm 13mm 12mm; }
  body { font: 9.5pt/1.4 system-ui, "Liberation Sans", Arial, sans-serif; color: #1e293b; margin: 0; }
  h1 { font-size: 18pt; margin: 0 0 1mm; color: #1e3a8a; }
  h2 { font-size: 11pt; margin: 3.4mm 0 1.2mm; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; break-after: avoid; }
  h2:nth-of-type(4) { break-before: page; margin-top: 0; }
  p { margin: 1.2mm 0; }
  p:has(> strong:only-child) { break-after: avoid; }
  blockquote { margin: 1.6mm 0; padding: 1mm 3mm; background: #fffbeb; border-left: 3px solid #f59e0b; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: .7mm 1.8mm; text-align: left; vertical-align: top; }
  th { background: #eff6ff; }
  tr { break-inside: avoid; }
  td:first-child, table:nth-of-type(2) td:nth-child(2) { white-space: nowrap; }
  ul, ol { margin: .8mm 0; padding-left: 5mm; }
  li { margin: .5mm 0; break-inside: avoid; }
  li:has(> input) { list-style: none; margin-left: -5mm; padding-left: 5.4mm; text-indent: -5.4mm; }
  input { appearance: none; width: 3mm; height: 3mm; border: 1px solid #475569; border-radius: .5mm; margin: 0 1.4mm 0 0; vertical-align: -.4mm; }
  a { color: #1d4ed8; }
`;

await mkdir(new URL("public/checklist/", ROOT), { recursive: true });
const browser = await chromium.launch();
try {
  for (const [lang, title] of Object.entries(LANGS)) {
    const name = `checklist-ai-act-cra.${lang}`;
    const md = await readFile(new URL(`content/${name}.md`, ROOT), "utf8");
    const page = await browser.newPage();
    await page.setContent(
      `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}</style></head><body>${marked.parse(md)}</body></html>`
    );
    await page.pdf({
      path: new URL(`public/checklist/${name}.pdf`, ROOT).pathname,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    await page.close();
  }
} finally {
  await browser.close();
}
