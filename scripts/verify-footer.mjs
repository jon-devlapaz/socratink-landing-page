// ENTRY_URL can open a protected preview before the checks visit INK_URL.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { devices, webkit } from "playwright-core";

const origin = new URL(process.env.INK_URL || "http://localhost:3001").origin;
const entry = new URL(process.env.ENTRY_URL || origin);
assert.equal(entry.origin, origin, "The preview share link must open INK_URL");
const out = path.resolve(process.env.INK_ARTIFACTS || "artifacts/footer");
const accessibility = "/contact#accessibility";
const email = "mailto:socratink.ai@gmail.com";
const footerLinks = [
  ["Privacy", "/privacy"], ["Terms", "/terms"],
  ["Accessibility", accessibility], ["Email support", email],
];
const navigation = { waitUntil: "domcontentloaded" };
await fs.mkdir(out, { recursive: true });
const browser = await webkit.launch();
const report = { origin, webkit: browser.version(), checks: [] };

async function checkTheme(theme) {
  const page = await browser.newPage({ ...devices["iPhone 13"], colorScheme: theme });
  page.setDefaultTimeout(12_000);
  const footer = page.getByRole("navigation", { name: "Footer", exact: true });
  const accessibilityLink = footer.getByRole("link", { name: "Accessibility", exact: true });
  async function checkFooter(step) {
    await footer.waitFor();
    const links = await footer.getByRole("link").evaluateAll(nodes =>
      nodes.map(node => [node.innerText.trim(), node.getAttribute("href")]));
    assert.deepEqual(links, footerLinks, theme + " " + step);
    report.checks.push({ theme, step, links });
  }
  async function checkAccessibility(step) {
    await page.waitForURL(origin + accessibility, navigation);
    const section = page.getByRole("region", { name: /accessib/i });
    const heading = section.getByRole("heading", { name: /accessib/i });
    await heading.waitFor();
    assert.equal(await heading.getAttribute("id"), "accessibility");
    const link = section.getByRole("link", { name: /email/i });
    await link.waitFor();
    const target = new URL(await link.getAttribute("href"));
    assert.equal(target.protocol + target.pathname, email);
    report.checks.push({ theme, step, heading: await heading.innerText(), email: target.href });
  }
  try {
    if (process.env.ENTRY_URL) await page.goto(entry.href, navigation);
    for (const [route, status] of [["/", 200], ["/contact", 200], ["/privacy", 200],
      ["/terms", 200], ["/no-such-page-for-footer-check", 404]]) {
      const response = await page.goto(origin + route, navigation);
      assert.equal(response.status(), status, route);
      await checkFooter(route + " HTTP " + status);
    }
    const direct = await page.goto(origin + "/accessibility", navigation);
    assert.equal(direct.status(), 200);
    await checkAccessibility("typed /accessibility");
    await page.goto(origin, navigation);
    for (let load = 1; load <= 3; load++) {
      await page.reload(navigation);
      await accessibilityLink.scrollIntoViewIfNeeded();
      await checkFooter("home reload " + load);
    }
    await page.screenshot({ path: path.join(out, theme + "-footer.png"), scale: "css" });
    await accessibilityLink.tap();
    await checkAccessibility("tapped Accessibility");
    await page.screenshot({ path: path.join(out, theme + "-accessibility.png"), scale: "css" });
  } finally {
    await page.close();
  }
}

try {
  for (const theme of ["light", "dark"]) await checkTheme(theme);
  console.log(report.checks.length + " footer checks passed on " + origin);
} catch (error) {
  // Navigation errors can include a private preview URL.
  console.error(error.message.replace(/https?:\/\/[^\s"'<>]+/g, "[URL]"));
  process.exitCode = 1;
} finally {
  await browser.close();
  await fs.writeFile(path.join(out, "report.json"), JSON.stringify(report, null, 2) + "\n");
}
