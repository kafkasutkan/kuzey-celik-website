import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/utk/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const root = "/Users/utk/Documents/Kuzey Çelik Websitesi";
const pages = ["index.html", "about.html", "capabilities.html", "projects.html", "certificates.html", "contact.html"];
const browser = await chromium.launch({
  headless: true,
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});

const results = [];

for (const file of pages) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto(`file://${root}/${file}`, { waitUntil: "load" });
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${root}/qa/${file.replace(".html", "")}-desktop.png`, fullPage: false });
  const desktop = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    h1: document.querySelector("h1")?.innerText,
    overflowing: [...document.querySelectorAll("body *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.right > window.innerWidth + 2;
      })
      .slice(0, 8)
      .map((element) => `${element.tagName}.${String(element.className).replace(/\s+/g, ".")}`),
    images: [...document.images].map((image) => ({
      src: image.getAttribute("src"),
      complete: image.complete,
      naturalWidth: image.naturalWidth,
    })),
  }));
  await page.close();

  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 1100 }, isMobile: true, deviceScaleFactor: 1 });
  await mobilePage.goto(`file://${root}/${file}`, { waitUntil: "load" });
  await mobilePage.waitForTimeout(250);
  await mobilePage.screenshot({ path: `${root}/qa/${file.replace(".html", "")}-mobile.png`, fullPage: false });
  const mobile = await mobilePage.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflowing: [...document.querySelectorAll("body *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.right > window.innerWidth + 2;
      })
      .slice(0, 8)
      .map((element) => `${element.tagName}.${String(element.className).replace(/\s+/g, ".")}`),
  }));
  await mobilePage.close();

  results.push({ file, errors, desktop, mobile });
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
