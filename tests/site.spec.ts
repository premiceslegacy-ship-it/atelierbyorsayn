import { expect, test } from "./fixtures";


for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 834, height: 1112 },
  { name: "tablet-wide", width: 1100, height: 1000 },
  { name: "desktop", width: 1440, height: 1000 },
]) {
  test(`accueil ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("region", { name: "Comparateur indicatif de coûts" })).toBeVisible();
    const chantier = page.getByRole("figure", { name: "Un chantier Atelier, du devis aux heures et aux dépenses" });
    await expect(chantier).toBeVisible();
    const position = await chantier.boundingBox();
    expect(position).not.toBeNull();
    expect(Math.abs(position!.x - (viewport.width - position!.x - position!.width))).toBeLessThanOrEqual(1);
    const panel = chantier.getByRole("tabpanel");
    const values = panel.locator("strong").filter({ hasText: /€$/ });
    await expect(values).toHaveCount(3);
    for (const value of await values.all()) {
      const bounds = await value.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const frame = element.closest('[role="tabpanel"]')!.getBoundingClientRect();
        return { left: rect.left, right: rect.right, frameLeft: frame.left, frameRight: frame.right };
      });
      expect(bounds.left).toBeGreaterThanOrEqual(bounds.frameLeft);
      expect(bounds.right).toBeLessThanOrEqual(bounds.frameRight);
    }
    const quoteTotal = page.locator("#produit").getByText("Total HT", { exact: true }).locator("..");
    const totalBounds = await quoteTotal.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const frame = element.closest('[aria-hidden="true"]')!.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom, frameTop: frame.top, frameBottom: frame.bottom };
    });
    expect(totalBounds.top).toBeGreaterThanOrEqual(totalBounds.frameTop);
    expect(totalBounds.bottom).toBeLessThanOrEqual(totalBounds.frameBottom);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`accueil-${viewport.name}.png`), fullPage: true });
  });
}

test("navigation mobile vers le produit et les offres", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?utm_source=google&utm_medium=cpc&utm_campaign=devis");
  const nav = page.getByRole("navigation", { name: "Navigation principale" });
  const menu = nav.getByRole("button", { name: /menu/i });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");

  const mobileNav = page.getByRole("navigation", { name: "Navigation mobile" });
  const productLink = mobileNav.getByRole("link", { name: "Produit", exact: true });
  const pricingLink = mobileNav.getByRole("link", { name: "Tarifs", exact: true });
  await expect(productLink).toHaveAttribute("href", /#produit$/);
  await expect(pricingLink).toHaveAttribute("href", /#tarifs$/);
  await expect(mobileNav.getByRole("link", { name: "Connexion", exact: true })).toHaveAttribute(
    "href",
    "https://app.atelier-btp.fr/login",
  );
  await productLink.click();
  await expect(page).toHaveURL(/#produit$/);
  await expect(page.locator("#produit")).toBeInViewport();

  const pricing = page.locator("#tarifs");
  await menu.click();
  await mobileNav.getByRole("link", { name: "Tarifs", exact: true }).click();
  await expect(page).toHaveURL(/#tarifs$/);
  await expect(pricing).toBeInViewport();
  await expect(pricing).toBeVisible();
  await expect(pricing).toContainText(/3[.\s]?000\s*€/);
  await expect(pricing).toContainText(/69\s*€/);
  await expect(pricing).toContainText(/169\s*€/);
  await expect(pricing).toContainText(/7\s*jours/i);
});


test("une page métier conserve son pricing et son simulateur", async ({ page }) => {
  await page.goto("/electricien");

  await expect(page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Tarifs", exact: true })).toHaveAttribute("href", /\/electricien\/?#tarifs$/);
  await page.getByRole("link", { name: "Voir les tarifs", exact: true }).click();
  await expect(page).toHaveURL(/\/electricien\/?#tarifs$/);
  await expect(page.locator("#tarifs")).toBeInViewport();

  await page.locator('#tarifs a[href$="#simulateur-ia"]').click();
  await expect(page).toHaveURL(/\/electricien\/?#simulateur-ia$/);
  await expect(page.locator("#simulateur-ia")).toBeInViewport();
});

test("enchaîner le CTA de la hero puis celui du simulateur garde le simulateur visible", async ({ page }) => {
  await page.goto("/peintre");

  await page.getByRole("link", { name: "Voir les tarifs", exact: true }).click();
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
  for (const route of ["/electricien", "/blog", "/blog/calcul-marge-chantier-btp", "/confidentialite"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname.replace(/\/$/, "")).toBe(route);
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Tarifs", exact: true }).click();
    await expect(page.locator("#tarifs")).toBeInViewport();
    expect(new URL(page.url()).pathname.replace(/\/$/, "")).toBe(route === "/electricien" ? "/electricien" : "");
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/blog");
  await page.screenshot({ path: testInfo.outputPath("blog-desktop.png"), fullPage: true });
  await page.goto("/electricien");
  await page.screenshot({ path: testInfo.outputPath("metier-desktop.png"), fullPage: true });
});
