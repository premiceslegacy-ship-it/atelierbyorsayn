import { expect, test } from "./fixtures";

const productImages = [
  "/product/chantier.webp",
  "/product/quote.webp",
  "/product/costs.webp",
  "/product/mobile-hours.webp",
  "/product/planning.webp",
  "/product/allocation.webp",
];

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
    await expect(page.getByRole("region", { name: "Démonstration interactive de préparation d'un devis" })).toHaveCount(0);
    await expect(page.getByRole("region", { name: "Comparateur indicatif de coûts" })).toHaveCount(0);
    for (const imagePath of productImages) {
      const image = page.locator(`img[src="${imagePath}"]`).filter({ visible: true }).first();
      await expect(image).toBeVisible();
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => {
        const screenshot = element as HTMLImageElement;
        return screenshot.complete && screenshot.naturalWidth > 0;
      })).toBe(true);
      if (imagePath === "/product/costs.webp") {
        const bounds = await image.evaluate((element) => {
          const image = element.getBoundingClientRect();
          const frame = element.closest("figure")!.getBoundingClientRect();
          return { image: { top: image.top, right: image.right, bottom: image.bottom, left: image.left }, frame: { top: frame.top, right: frame.right, bottom: frame.bottom, left: frame.left } };
        });
        expect(bounds.image.bottom).toBeLessThanOrEqual(bounds.frame.bottom + 1);
        expect(bounds.image.top).toBeGreaterThanOrEqual(bounds.frame.top - 1);
        expect(bounds.image.left).toBeGreaterThanOrEqual(bounds.frame.left - 1);
        expect(bounds.image.right).toBeLessThanOrEqual(bounds.frame.right + 1);
      }
    }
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
