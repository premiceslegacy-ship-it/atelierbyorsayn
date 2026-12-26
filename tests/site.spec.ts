import { expect, test } from "./fixtures";


for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "mobile-narrow", width: 320, height: 844 },
  { name: "tablet", width: 834, height: 1112 },
  { name: "tablet-wide", width: 1100, height: 1000 },
  { name: "desktop", width: 1440, height: 1000 },
]) {
  test(`accueil ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("region", { name: "Coût cumulé des logiciels BTP" })).toBeVisible();
    await page.getByRole("button", { name: "Refuser", exact: true }).click();
    // Le mètre tiré change le mur et le total, au clavier aussi.
    const tape = page.getByRole("slider", { name: "Longueur du mur, en centimètres" });
    await tape.press("End");
    await expect(tape).toHaveAttribute("aria-valuetext", /6,40 mètres/);
    await expect(page.getByText("Faïence, 16,00 m²")).toBeVisible();
    await expect(page.locator("#produit article")).toContainText("5 159,00 €");
    await expect(page.locator("#envoyer").getByRole("img", { name: /Aperçu avant envoi/ })).toHaveAccessibleName(/5 159,00 € TTC/);
    await expect(page.locator("#factures article").first()).toContainText("5 159,00 €");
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
  const productLink = mobileNav.getByRole("link", { name: "Fonctionnalités", exact: true });
  const pricingLink = mobileNav.getByRole("link", { name: "Tarifs", exact: true });
  await expect(productLink).toHaveAttribute("href", /#produit$/);
  await expect(pricingLink).toHaveAttribute("href", /#tarifs$/);
  await expect(mobileNav.getByRole("link", { name: "Se connecter", exact: true })).toHaveAttribute(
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


test("une page métier conserve ses tarifs et sa comparaison", async ({ page }) => {
  await page.goto("/electricien");

  await expect(page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Tarifs", exact: true })).toHaveAttribute("href", /\/electricien\/?#tarifs$/);
  await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Tarifs", exact: true }).click();
  await expect(page).toHaveURL(/\/electricien\/?#tarifs$/);
  await expect(page.locator("#tarifs")).toBeInViewport();
  const scrolled = await page.evaluate(() => window.scrollY);
  expect(scrolled).toBeGreaterThan(0);
  await expect(page.locator("#tarifs").getByRole("region", { name: "Coût cumulé des logiciels BTP" })).toBeVisible();
  await page.getByRole("link", { name: "Source 1", exact: true }).click();
  await expect(page.getByRole("complementary", { name: "Sources" })).toBeInViewport();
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
