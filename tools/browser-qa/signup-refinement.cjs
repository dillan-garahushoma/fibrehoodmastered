const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const target = process.env.SIGNUP_URL || "http://127.0.0.1:5175/signup";
const screenshotDir = path.resolve(__dirname, "../../.playwright-cli/signup-final");
fs.mkdirSync(screenshotDir, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-proxy-server"],
    ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : {}),
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(8000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  try {
    await page.goto(target, { waitUntil: "domcontentloaded", timeout: 20000 });
    await page.locator(".signup-plan-choice").first().waitFor();
    assert.equal(await page.getByText("A connection that fits.", { exact: true }).count(), 0);
    assert.equal(await page.locator(".signup-form__progress").count(), 0);
    assert.equal(await page.locator(".connection-profile__logo").isVisible(), true);
    const planSummaries = await page.locator(".signup-plan-choice:not(.signup-plan-choice--unsure) .signup-plan-choice__summary").allTextContents();
    assert.ok(planSummaries.every((summary) => /^\d+ Mbps down$/.test(summary.trim())));
    const numberColor = await page.locator(".signup-form__counter strong").evaluate((number) => getComputedStyle(number).color);
    const homeIconColor = await page.locator('.signup-category-switch__button[data-selected="true"] svg').evaluate((icon) => getComputedStyle(icon).color);
    assert.equal(numberColor, homeIconColor);
    assert.ok(await page.locator(".connection-profile:not(.is-started) .connection-profile__logo img").evaluate((logo) => logo.getBoundingClientRect().width >= 190));
    assert.ok(await page.locator(".connection-profile__intro-copy h2").evaluate((heading) => parseFloat(getComputedStyle(heading).fontSize) >= 52));
    await page.screenshot({ path: path.join(screenshotDir, "step-1-plan-desktop.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(screenshotDir, "step-1-plan-mobile.png"), fullPage: true });
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.locator('input[name="planCategory"]').first().focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator('input[name="planCategory"]:checked').inputValue(), "business");
    const categoryColors = await page.locator('.signup-category-switch__button[data-selected="true"]').evaluate((button) => ({
      icon: getComputedStyle(button.querySelector("svg")).color,
      border: getComputedStyle(button.querySelector(".signup-category-switch__surface")).borderTopColor,
      underline: getComputedStyle(button.querySelector(".signup-category-switch__surface"), "::after").display,
    }));
    assert.equal(categoryColors.icon, categoryColors.border);
    assert.equal(categoryColors.underline, "none");
    await page.locator(".signup-plan-choice").filter({ hasText: "Small Business" }).click();
    await page.waitForTimeout(350);
    const planAlignment = await page.locator(".signup-plan-choice").filter({ hasText: "Small Business" }).evaluate((row) => {
      const bullet = row.querySelector(".signup-plan-choice__indicator").getBoundingClientRect();
      const copy = row.querySelector(".signup-plan-choice__copy").getBoundingClientRect();
      const price = row.querySelector(".signup-plan-choice__price strong").getBoundingClientRect();
      const period = row.querySelector(".signup-plan-choice__price > span").getBoundingClientRect();
      return { bulletBeforePlan: bullet.left < copy.left, pricePeriodStartDelta: Math.abs(price.left - period.left) };
    });
    assert.equal(planAlignment.bulletBeforePlan, true);
    assert.ok(planAlignment.pricePeriodStartDelta <= 1);
    const selectedFills = await page.locator(".signup-plan-choice.is-selected .signup-plan-choice__selected-mark").evaluate((mark) => ({
      mark: getComputedStyle(mark).backgroundColor,
      indicator: getComputedStyle(mark.parentElement).backgroundColor,
      color: getComputedStyle(mark).color,
    }));
    assert.equal(selectedFills.mark, "rgba(0, 0, 0, 0)");
    assert.equal(selectedFills.indicator, "rgba(0, 0, 0, 0)");
    assert.equal(selectedFills.color, "rgb(18, 140, 126)");
    assert.equal(await page.locator(".connection-profile__item").first().innerText(), "Plan\nSmall Business");
    assert.equal(await page.locator(".connection-profile__logo").count(), 0);
    await page.screenshot({ path: path.join(screenshotDir, "step-1-plan-selected-desktop.png") });

    await page.getByRole("button", { name: "Continue" }).click();
    assert.equal(await page.locator(".signup-form").getAttribute("data-step"), "1");
    assert.equal(await page.locator(".signup-form__scroll").getAttribute("role"), null);
    assert.equal(await page.locator(".signup-form__scroll").evaluate((region) => getComputedStyle(region).overflowY), "visible");
    const detailsLayout = await page.locator(".signup-fields-grid").evaluate((grid) => ({
      columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
      gap: parseFloat(getComputedStyle(grid).rowGap),
      fieldWidths: [...grid.children].map((field) => Math.round(field.getBoundingClientRect().width)),
    }));
    assert.equal(detailsLayout.columns, 1);
    assert.ok(detailsLayout.gap >= 20);
    assert.ok(detailsLayout.fieldWidths.every((width) => width >= 400));
    await page.screenshot({ path: path.join(screenshotDir, "step-2-details-desktop.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(screenshotDir, "step-2-details-mobile.png"), fullPage: true });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForFunction(() => window.scrollY > 0);
    await page.getByRole("button", { name: "Back" }).click();
    await page.waitForFunction(() => window.scrollY === 0, { timeout: 4000 });
    assert.equal(await page.locator(".signup-form").getAttribute("data-step"), "0");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.waitForFunction(() => window.scrollY === 0, { timeout: 4000 });
    assert.equal(await page.locator(".signup-form").getAttribute("data-step"), "1");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole("button", { name: "Continue" }).click();
    assert.equal(await page.locator("#firstName").getAttribute("aria-invalid"), "true");
    await page.screenshot({ path: path.join(screenshotDir, "step-2-details-error-desktop.png") });
    await page.locator("#firstName").fill("Amina");
    await page.locator("#lastName").fill("Moyo");
    await page.locator("#phone").fill("0771234567");
    await page.getByRole("button", { name: "Continue" }).click();
    assert.equal(await page.locator(".signup-form").getAttribute("data-step"), "2");
    assert.equal(await page.locator(".signup-form__scroll").getAttribute("role"), null);
    assert.equal(await page.locator(".signup-form__scroll").evaluate((region) => getComputedStyle(region).overflowY), "visible");
    await page.screenshot({ path: path.join(screenshotDir, "step-3-address-desktop.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(screenshotDir, "step-3-address-mobile.png"), fullPage: true });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator("#suburb").fill("Avondale");
    await page.locator("#street").fill("12 Ridge Road");
    assert.match(await page.locator(".connection-profile__item").nth(2).innerText(), /12 Ridge Road, Avondale/);
    assert.match(await page.locator(".connection-profile__item").nth(2).innerText(), /Coverage check pending/);
    await page.getByRole("button", { name: "Continue" }).click();
    assert.equal(await page.locator(".signup-form").getAttribute("data-step"), "3");
    assert.equal(await page.locator(".signup-form__scroll").getAttribute("role"), null);
    assert.equal(await page.locator(".signup-form__scroll").evaluate((region) => getComputedStyle(region).overflowY), "visible");
    await page.screenshot({ path: path.join(screenshotDir, "step-4-contact-desktop.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(screenshotDir, "step-4-contact-mobile.png"), fullPage: true });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator(".signup-contact-option").filter({ hasText: "Call" }).click();
    await page.screenshot({ path: path.join(screenshotDir, "step-4-contact-selected-desktop.png") });
    assert.match(await page.locator(".connection-profile__item").nth(3).innerText(), /Call/);
    await page.getByRole("button", { name: "Back" }).click();
    assert.equal(await page.locator("#street").inputValue(), "12 Ridge Road");
    await page.getByRole("button", { name: "Back" }).click();
    assert.equal(await page.locator("#firstName").inputValue(), "Amina");

    for (const [width, height] of [[1366, 768], [1280, 720], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      const visible = await page.locator(".signup-button--continue").evaluate((button) => {
        const rect = button.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= innerHeight;
      });
      assert.equal(visible, true, `Continue action fits at ${width}×${height}`);
    }

    const overflowPage = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await overflowPage.goto(target, { waitUntil: "domcontentloaded", timeout: 20000 });
    await overflowPage.locator(".signup-plan-choice").first().waitFor();
    await overflowPage.locator(".signup-plan-choice").filter({ hasText: "Smart Home Connect" }).click();
    await overflowPage.waitForTimeout(300);
    const contentOverflows = await overflowPage.locator(".signup-form__scroll").evaluate((region) => region.scrollHeight > region.clientHeight + 2);
    assert.equal(await overflowPage.locator(".signup-scroll-cue").isVisible(), contentOverflows);
    if (contentOverflows) {
      await overflowPage.waitForTimeout(900);
      await overflowPage.getByRole("button", { name: "Scroll to more form options" }).click();
      await overflowPage.waitForTimeout(400);
      assert.equal(await overflowPage.locator(".signup-scroll-cue").isVisible(), false);
    }
    await overflowPage.close();

    const breakpointWidths = [];
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      await page.setViewportSize({ width, height: width <= 390 ? 844 : 900 });
      breakpointWidths.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth })));
      await page.screenshot({ path: path.join(screenshotDir, `responsive-${width}.png`), fullPage: true });
    }
    assert.ok(breakpointWidths.every(({ width, documentWidth }) => width === documentWidth));

    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true);
    assert.deepEqual(pageErrors, []);
    console.log(JSON.stringify({ result: "Signup refinement browser checks passed; no request was submitted.", screenshots: screenshotDir, breakpointWidths }, null, 2));
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
