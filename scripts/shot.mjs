/**
 * QA screenshotter — real viewport emulation via the locally installed Chrome.
 * Dev tooling only; not part of the shipped bundle.
 *
 *   node scripts/shot.mjs <outDir> <tag> [width,height ...]
 */
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
const URL = process.env.SHOT_URL ?? "http://localhost:3000/";

const [outDir, tag, ...sizeArgs] = process.argv.slice(2);
const sizes = (sizeArgs.length ? sizeArgs : ["390,844", "1440,900"]).map((s) => {
  const [width, height] = s.split(",").map(Number);
  return { width, height };
});

mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--hide-scrollbars"],
});

for (const { width, height } of sizes) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  if (process.env.SHOT_REDUCED_MOTION === "1") {
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
  }
  await page.goto(URL, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);

  const metrics = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
    h1Count: document.querySelectorAll("h1").length,
    displayFont: getComputedStyle(
      document.querySelector("h1, h2") ?? document.body,
    ).fontFamily,
  }));

  const overflow = metrics.scrollWidth > metrics.innerWidth;
  console.log(
    `${width}x${height}  innerWidth=${metrics.innerWidth}  scrollWidth=${metrics.scrollWidth}` +
      `  h-overflow=${overflow ? "YES" : "no"}  docHeight=${metrics.scrollHeight}` +
      `  h1=${metrics.h1Count}  font=${metrics.displayFont}`,
  );

  await page.screenshot({ path: `${outDir}/${tag}-${width}.png` });
  await page.close();
}

await browser.close();
