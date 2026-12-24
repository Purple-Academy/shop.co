// Takes screenshots of our site and compares them with the PNG files exported from Figma.
//   npm run compare                        everything that has a PNG in design/
//   npm run compare -- hero brands         only these parts
//   npm run compare -- hero --mobile       only mobile (or --desktop)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { preview } from "vite";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { parts, viewports, limit } from "./compare.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const reports = path.join(root, "reports");
const args = process.argv.slice(2);
const names = args.filter((a) => !a.startsWith("--"));
const sizes = Object.keys(viewports).filter((v) => args.includes(`--${v}`));
const unknown = names.filter((n) => !parts.some((p) => p.name === n));
if (unknown.length) {
  console.error(
    `Unknown part: ${unknown.join(", ")}\nYou can use: ${parts.map((p) => p.name).join(", ")}`,
  );
  process.exit(1);
}

const jobs = [];
const missing = [];
for (const view of sizes.length ? sizes : Object.keys(viewports)) {
  for (const part of parts.filter((p) => !names.length || names.includes(p.name))) {
    const file = path.join(root, "design", view, `${part.name}.png`);
    (fs.existsSync(file) ? jobs : missing).push({ ...part, view, file });
  }
}
if (names.length)
  missing.forEach((m) =>
    console.log(`-  design/${m.view}/${m.name}.png is missing. Export it from Figma at 1x.`),
  );
if (!jobs.length) {
  console.log("Nothing to compare yet. Add PNG files to design/desktop or design/mobile.");
  process.exit(names.length ? 1 : 0);
}

// Uses the browser you already have. If none is found: npx playwright install chromium
async function openBrowser() {
  for (const options of [{ channel: "chrome" }, { channel: "msedge" }, {}]) {
    try {
      return await chromium.launch(options);
    } catch {
      /* try the next one */
    }
  }
  throw new Error("No browser found. Run: npx playwright install chromium");
}

// Puts an image on a canvas of the given size, so two images of different heights can be compared.
function pad(image, width, height) {
  if (image.width === width && image.height === height) return image;
  const result = new PNG({ width, height });
  result.data.fill(0);
  for (let i = 0; i < result.data.length; i += 4) result.data.set([255, 0, 255, 255], i);
  PNG.bitblt(image, result, 0, 0, image.width, image.height, 0, 0);
  return result;
}

fs.rmSync(reports, { recursive: true, force: true });
fs.mkdirSync(reports, { recursive: true });
const browser = await openBrowser();
const server = await preview({ root, preview: { port: 4179 }, logLevel: "error" });
const base = server.resolvedUrls.local[0].replace(/\/$/, "");
const results = [];

try {
  for (const job of jobs) {
    const page = await browser.newPage({
      viewport: viewports[job.view],
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const id = `${job.view}-${job.name}`;
    try {
      await page.goto(base + job.path, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      if (job.view === "mobile" && job.clickOnMobile) await page.locator(job.clickOnMobile).click();
      // Move the mouse away so that no hover styles are visible.
      await page.mouse.move(0, 0);
      const options = { animations: "disabled", timeout: 8000 };
      const shot = job.selector
        ? await page.locator(job.selector).first().screenshot(options)
        : await page.screenshot({ ...options, fullPage: true });
      const ours = PNG.sync.read(shot);
      const design = PNG.sync.read(fs.readFileSync(job.file));
      const width = Math.max(ours.width, design.width);
      const height = Math.max(ours.height, design.height);
      const diff = new PNG({ width, height });
      const changed = pixelmatch(
        pad(design, width, height).data,
        pad(ours, width, height).data,
        diff.data,
        width,
        height,
        { threshold: 0.1 },
      );
      const percent = (changed / (width * height)) * 100;
      fs.writeFileSync(path.join(reports, `${id}-ours.png`), shot);
      fs.copyFileSync(job.file, path.join(reports, `${id}-design.png`));
      fs.writeFileSync(path.join(reports, `${id}-diff.png`), PNG.sync.write(diff));
      const sizeNote =
        ours.width === design.width && ours.height === design.height
          ? ""
          : `size: ours ${ours.width}x${ours.height}, design ${design.width}x${design.height}`;
      results.push({ id, percent, ok: percent <= limit, note: sizeNote });
    } catch (error) {
      results.push({ id, ok: false, note: `Could not compare: ${error.message.split("\n")[0]}` });
    }
    await page.close();
    const r = results.at(-1);
    console.log(
      `${r.ok ? "OK  " : "FIX "} ${r.id}  ${r.percent === undefined ? "" : `${r.percent.toFixed(2)}%`}  ${r.note}`,
    );
  }
} finally {
  await browser.close();
  await server.close();
}

const cards = results
  .map(
    (
      r,
    ) => `<section><h2 class="${r.ok ? "ok" : "fix"}">${r.id} ${r.percent === undefined ? "" : `${r.percent.toFixed(2)}%`}</h2><p>${r.note.replace(/</g, "&lt;")}</p>
${r.percent === undefined ? "" : `<div>${["design", "ours", "diff"].map((k) => `<figure><figcaption>${k}</figcaption><a href="${r.id}-${k}.png"><img src="${r.id}-${k}.png" alt=""></a></figure>`).join("")}</div>`}</section>`,
  )
  .join("\n");
fs.writeFileSync(
  path.join(reports, "index.html"),
  `<!doctype html><meta charset="utf-8"><title>Design comparison</title><style>
body{font:16px system-ui;margin:32px;background:#f4f4f4}section{background:#fff;padding:16px 24px;margin-bottom:24px;border-radius:8px}
div{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:start}figure{margin:0}img{width:100%;border:1px solid #ccc}.ok{color:#087a35}.fix{color:#c01616}</style>
<h1>Design comparison (limit ${limit}%)</h1>${cards}`,
);
console.log("\nReport: reports/index.html");
process.exit(results.every((r) => r.ok) ? 0 : 1);
