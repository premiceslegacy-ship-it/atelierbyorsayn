/// <reference lib="es2024.promise" />
import { expect, test } from "./fixtures";

for (const width of [390, 1280]) {
  test(`contact clavier et retour au déclencheur à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const trigger = page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Poser une question", exact: true });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByLabel("Prénom", { exact: true })).toBeFocused();
    const controls = await dialog.locator('button, input, select, textarea, a[href]').count();
    for (let i = 0; i < controls + 2; i++) {
      await page.keyboard.press("Tab");
      expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    }
    for (let i = 0; i < controls + 2; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.press("Enter");
    await expect(dialog).toBeVisible();
    const bounds = await dialog.boundingBox();
    if (!bounds) throw new Error("Dialogue non visible après réouverture.");
    await page.mouse.click(Math.max(1, bounds.x - 8), bounds.y + bounds.height / 2);
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });
}

test("la comparaison conserve les volumes et la durée après consultation des abonnements", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const simulator = page.getByRole("region", { name: "Comparateur indicatif de coûts" });
  const quotes = simulator.getByRole("textbox", { name: "Devis chiffrés ou analysés par les assistants d'Atelier", exact: true });
  await quotes.fill("45");
  const duration = simulator.getByRole("group", { name: "Durée de comparaison" }).getByRole("button").nth(1);
  await duration.click();
  const durationName = await duration.innerText();
  await expect(duration).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Je démarre maintenant/ }).click();
  await expect(page.locator('a.pricing-card[href*="preferred=pro"]')).toBeVisible();
  await page.getByRole("button", { name: "Voir l'offre clé en main", exact: true }).click();
  await page.locator('#tarifs a[href$="#simulateur-ia"]').click();
  await expect(quotes).toHaveValue("45");
  await expect(simulator.getByRole("button", { name: durationName, exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("la démonstration attend les choix du lecteur, même avec mouvement réduit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  const demo = page.locator("#demo");
  const steps = demo.getByRole("navigation", { name: "Étapes de la démonstration" }).getByRole("button");
  await steps.nth(0).click();
  await page.clock.fastForward(90_000);
  await expect(steps.nth(0)).toHaveAttribute("aria-current", "step");
  await steps.nth(1).click();
  await expect(steps.nth(1)).toHaveAttribute("aria-current", "step");
});

test("fermer un contact en attente ne relance ni la capture ni WhatsApp après réouverture", async ({ page, context }) => {
  const { promise: pending, resolve: release } = Promise.withResolvers<void>();
  let captures = 0;
  let whatsappVisits = 0;
  await page.route("**/api/lead", async (route) => {
    captures += 1;
    await pending;
    await route.fulfill({ contentType: "application/json", body: "{}" });
  });
  await context.route("https://wa.me/**", (route) => {
    whatsappVisits += 1;
    return route.fulfill({ contentType: "text/html", body: "<title>Brouillon de qualification</title>" });
  });
  try {
    await page.goto("/");
    const trigger = page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Poser une question", exact: true });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Prénom", { exact: true }).fill("Qualification");
    await dialog.getByLabel("Téléphone", { exact: true }).fill("06 12 34 56 78");
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      dialog.locator('button[type="submit"]').click(),
    ]);
    await expect.poll(() => captures).toBe(1);
    await dialog.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect.poll(() => popup.isClosed()).toBe(true);
    await trigger.click();
    await expect(dialog.locator('button[type="submit"]')).toBeDisabled();
    await dialog.getByLabel("Prénom", { exact: true }).press("Enter");
    expect(captures).toBe(1);
    release();
    await expect(dialog.locator('button[type="submit"]')).toBeEnabled();
    await expect(dialog.getByLabel("Prénom", { exact: true })).toHaveValue("Qualification");
    await expect(dialog.getByText("Merci, votre demande est enregistrée.", { exact: true })).toHaveCount(0);
    expect(whatsappVisits).toBe(0);
    expect(captures).toBe(1);
  } finally {
    release();
  }
});
