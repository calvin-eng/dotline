import { createServer } from "vite";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readdir, mkdir } from "node:fs/promises";
import { join } from "node:path";

const server = await createServer({ server: { host: "127.0.0.1", port: 0 }, logLevel: "error" });
let browser;
try {
  await server.listen();
  const address = server.httpServer.address();
  const url = `http://127.0.0.1:${address.port}`;
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => { if (response.status() >= 400) console.log(response.status(), response.url()); });
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto(url, { waitUntil: "networkidle" });
  assert.match(await page.title(), /Dotline/);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator(".preview-notice").count(), 0);
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const box = selector => {
        const r = document.querySelector(selector).getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
      };
      return { copy: box(".hero-copy"), visual: box(".hero-visual"), hero: box(".hero-section"),
        nav: box(".site-header"), scrollWidth: document.documentElement.scrollWidth };
    });
    const { copy, visual, hero, nav } = layout;
    assert.ok(copy.right <= visual.left || copy.bottom <= visual.top, `Hero overlap at ${width}px`);
    assert.ok(visual.top >= nav.bottom && visual.bottom <= hero.bottom, `Hero bounds at ${width}px`);
    assert.ok(layout.scrollWidth <= width, `Horizontal overflow at ${width}px`);
    if (process.env.HERO_CHECK_DIR && [1440, 768, 390].includes(width)) {
      await mkdir(process.env.HERO_CHECK_DIR, { recursive: true });
      await page.screenshot({ path: join(process.env.HERO_CHECK_DIR, `hero-${width}.png`) });
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator(".hero-logo:not(.is-hidden)").waitFor({ timeout: 9000 });
  if (process.env.HERO_CHECK_DIR) {
    await page.waitForFunction(() => getComputedStyle(document.querySelector(".hero-logo")).opacity === "1");
    await page.screenshot({ path: join(process.env.HERO_CHECK_DIR, "hero-logo.png") });
  }
  await page.getByRole("link", { name: "Request a Quote", exact: true }).first().click();
  assert.equal(new URL(page.url()).hash, "#contact");
  await page.getByRole("button", { name: "Open email draft" }).click();
  assert.equal(await page.locator(".quote-form").evaluate(form => form.checkValidity()), false);
  await page.goto(url, { waitUntil: "networkidle" });
  const brokenAnchors = await page.locator('a[href^="#"]').evaluateAll(links =>
    links.map(a => a.getAttribute("href")).filter(href => href.length > 1 && !document.getElementById(href.slice(1)))
  );
  assert.deepEqual(brokenAnchors, []);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects", exact: true }).click();
  await page.getByRole("button", { name: "Apartments", exact: true }).click();
  assert.equal(await page.locator("#projects article").count(), 5);
  await page.getByRole("button", { name: "All", exact: true }).click();
  assert.equal(await page.locator("#projects article").count(), 32);
  for (const category of ["Residential Buildings", "Commercial Buildings", "Grain Silos", "Civil Works", "Interior & Finishing"]) {
    await page.getByRole("button", { name: category, exact: true }).click();
    assert.ok(await page.locator("#projects article").count() > 0);
  }
  await page.getByRole("button", { name: "All", exact: true }).click();
  const images = await page.locator("img").evaluateAll(imgs =>
    imgs.filter(img => img.complete && img.naturalWidth === 0).map(img => img.src)
  );
  assert.deepEqual(images, []);
  const candidates = await readdir(new URL("../public/assets/", import.meta.url));
  const decoded = await page.evaluate(async files => Promise.all(files.map(file => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = "/assets/" + file;
  }))), candidates);
  assert.ok(decoded.every(Boolean), "Restored image failed to load");
  const brokenRendered = await page.locator("img").evaluateAll(async images => {
    await Promise.all(images.map(async image => {
      image.loading = "eager";
      try { await image.decode(); } catch { /* Report below. */ }
    }));
    return images.filter(image => !image.naturalWidth).map(image => image.src);
  });
  assert.deepEqual(brokenRendered, []);
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const imageProblems = await page.locator("img").evaluateAll(async images => {
      await Promise.all(images.map(image => image.decode().catch(() => {})));
      return images.filter(image =>
        !image.naturalWidth || getComputedStyle(image).objectFit === "fill"
      ).map(image => image.src);
    });
    assert.deepEqual(imageProblems, [], `Image rendering at ${width}px`);
  }
  await page.setViewportSize({ width: 768, height: 1024 });
  const tablet = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
  assert.ok(tablet.scroll <= tablet.width, JSON.stringify(tablet));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services", exact: true }).click();
  assert.equal(await page.getByRole("button", { name: "Menu" }).count(), 1);
  const dimensions = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
  assert.ok(dimensions.scroll <= dimensions.width, JSON.stringify(dimensions));
  assert.deepEqual(errors, []);
  console.log("Passed desktop navigation, project filters, anchor targets, loaded images, mobile menu, width and page-error checks.");
} finally {
  await browser?.close();
  await server.close();
}
