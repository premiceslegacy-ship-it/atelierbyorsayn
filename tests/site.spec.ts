import { expect, test } from "./fixtures";

for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 834, height: 1112 },
  { name: "desktop", width: 1440, height: 1000 },
]) {
  test(`accueil ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.locator("#demo")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`accueil-${viewport.name}.png`), fullPage: true });
  });
}

test("navigation mobile, WhatsApp, démo et pricing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?utm_source=google&utm_medium=cpc&utm_campaign=devis");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(page.getByRole("link", { name: "Tips de chantier" }).last()).toBeVisible();
  await menu.click();
  await page.locator("#demo").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Étape 4 : Vous vérifiez/ }).click();
  await expect(page.locator("#demo").getByRole("button", { name: /Envoyer le devis/ })).toBeVisible();
  await page.locator("#tarifs").scrollIntoViewIfNeeded();
  await expect(page.locator("#tarifs")).toContainText(/3.000 €/);
  await page.getByRole("button", { name: /Je démarre maintenant/ }).click();
  const trialLinks = page.locator("a.pricing-card");
  await expect(trialLinks).toHaveCount(2);
  await expect(trialLinks.nth(0)).toBeVisible();
  await expect(trialLinks.nth(1)).toBeVisible();
  await expect(trialLinks.nth(0)).toHaveAttribute("href", /preferred=pro/);
  await expect(trialLinks.nth(1)).toHaveAttribute("href", "https://app.atelier-btp.fr/login?mode=signup&intent=none&preferred=expert&source=atelier-lp");
  await expect(page.locator("#tarifs")).toContainText(/69 €/);
  await expect(page.locator("#tarifs")).toContainText(/169 €/);
  const preservedHref = await trialLinks.nth(0).evaluate((element) => {
    element.addEventListener("click", (event) => event.preventDefault(), { once: true });
    (element as HTMLAnchorElement).click();
    return (element as HTMLAnchorElement).href;
  });
  expect(preservedHref).toContain("utm_source=google");
  expect(preservedHref).toContain("utm_campaign=devis");
});


test("une page métier conserve son pricing et son simulateur", async ({ page }) => {
  await page.goto("/electricien");

  await expect(page.getByRole("link", { name: "Reprendre le contrôle" })).toHaveAttribute("href", /\/electricien\/?#tarifs$/);
  await page.locator('.trade-hero a[href$="#tarifs"]').click();
  await expect(page).toHaveURL(/\/electricien\/?#tarifs$/);
  await expect(page.locator("#tarifs")).toBeInViewport();

  await page.locator('#tarifs a[href$="#simulateur-ia"]').click();
  await expect(page).toHaveURL(/\/electricien\/?#simulateur-ia$/);
  await expect(page.locator("#simulateur-ia")).toBeInViewport();
});

test("enchaîner le CTA de la hero puis celui du simulateur garde le simulateur visible", async ({ page }) => {
  await page.goto("/peintre");

  await page.locator('.trade-hero a[href$="#tarifs"]').click();
  await expect(page).toHaveURL(/\/peintre\/?#tarifs$/);
  await expect(page.locator("#tarifs")).toBeInViewport();

  await page.locator('#tarifs a[href$="#simulateur-ia"]').click();
  await expect(page).toHaveURL(/\/peintre\/?#simulateur-ia$/);
  await expect(page.locator("#simulateur-ia")).toBeInViewport();

  const simulatorPosition = await page.locator("#simulateur-ia").evaluate((element) => ({
    top: element.getBoundingClientRect().top,
    scrollY: window.scrollY,
  }));
  expect(simulatorPosition.scrollY).toBeGreaterThan(0);
  expect(simulatorPosition.top).toBeLessThan(page.viewportSize()!.height);
  expect(simulatorPosition.top).toBeGreaterThan(-1000);
});


test("pages publiques clés", async ({ page }, testInfo) => {
  for (const route of ["/electricien", "/blog", "/blog/calcul-marge-chantier-btp"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname.replace(/\/$/, "")).toBe(route);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/blog");
  await page.screenshot({ path: testInfo.outputPath("blog-desktop.png"), fullPage: true });
  await page.goto("/electricien");
  await page.screenshot({ path: testInfo.outputPath("metier-desktop.png"), fullPage: true });
});
