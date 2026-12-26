import { expect, test } from "./fixtures";
import { metiers } from "../src/data/metiers";

test("l'offre Pro conserve ses paramètres d'inscription et les UTM", async ({ page }) => {
  await page.goto("/?utm_source=google&utm_medium=cpc&utm_campaign=devis");
  await page.locator("#tarifs").scrollIntoViewIfNeeded();

  const trial = page.locator('#tarifs a[href*="preferred=pro"]');
  await expect(trial).toBeVisible();
  await page.route("https://app.atelier-btp.fr/login**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Inscription isolée</title>" }));
  await expect(trial).toHaveAttribute("href", /app\.atelier-btp\.fr\/login/);

  await trial.click();
  await page.waitForURL(/app\.atelier-btp\.fr\/login/);
  const destination = new URL(page.url());
  expect(destination.searchParams.get("mode")).toBe("signup");
  expect(destination.searchParams.get("intent")).toBe("trial");
  expect(destination.searchParams.get("preferred")).toBe("pro");
  expect(destination.searchParams.get("utm_source")).toBe("google");
  expect(destination.searchParams.get("utm_medium")).toBe("cpc");
  expect(destination.searchParams.get("utm_campaign")).toBe("devis");
});

test("l'offre Expert conserve son niveau d'inscription et les UTM", async ({ page }) => {
  await page.goto("/?utm_source=google&utm_medium=cpc&utm_campaign=devis");
  await page.locator("#tarifs").scrollIntoViewIfNeeded();

  const expert = page.locator('#tarifs a[href*="preferred=expert"]');
  await expect(expert).toBeVisible();
  await page.route("https://app.atelier-btp.fr/login**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Inscription isolée</title>" }));
  await expert.click();
  await page.waitForURL(/app\.atelier-btp\.fr\/login/);
  const destination = new URL(page.url());
  expect(destination.hostname).toBe("app.atelier-btp.fr");
  expect(destination.pathname).toBe("/login");
  expect(destination.searchParams.get("mode")).toBe("signup");
  expect(destination.searchParams.get("intent")).toBe("none");
  expect(destination.searchParams.get("preferred")).toBe("expert");
  expect(destination.searchParams.get("source")).toBe("atelier-lp");
  expect(destination.searchParams.get("utm_source")).toBe("google");
  expect(destination.searchParams.get("utm_medium")).toBe("cpc");
  expect(destination.searchParams.get("utm_campaign")).toBe("devis");
});

for (const metier of metiers) {
  test(`les CTA WhatsApp gardent le contexte ${metier.metier}`, async ({ page, context }) => {
    await page.route("**/api/lead", (route) => route.fulfill({ status: 200, contentType: "application/json", body: "{}" }));
    await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp test</title>" }));
    await page.goto(`/${metier.slug}`);

    await page.locator("#tarifs").scrollIntoViewIfNeeded();
    if ((process.env.VITE_SETUP_CHECKOUT_ENABLED ?? "true") === "true") {
      const setup = page.getByRole("link", { name: "Choisir cette offre", exact: true });
      const checkout = "https://app.atelier-btp.fr/cle-en-main/commande";
      await context.route(checkout, route => route.fulfill({ contentType: "text/html", body: "<title>Commande isolée</title>" }));
      await setup.click();
      await expect(page).toHaveURL(checkout);
      await page.goBack();
    } else {
      await page.getByRole("button", { name: "Choisir cette offre", exact: true }).click();
      const setupDialog = page.getByRole("dialog");
      await setupDialog.getByLabel("Prénom").fill("Test");
      await setupDialog.getByLabel("Téléphone").fill("06 12 34 56 78");
      const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        setupDialog.getByRole("button", { name: /Continuer sur WhatsApp/ }).click(),
      ]);
      await popup.waitForURL(/wa\.me\/33651664068/);
      const message = new URL(popup.url()).searchParams.get("text") ?? "";
      expect(message.toLocaleLowerCase("fr")).toContain(metier.whatsapp.toLocaleLowerCase("fr"));
      await popup.close();
      await setupDialog.getByRole("button", { name: "Fermer" }).click();
      await expect(setupDialog).not.toBeVisible();
    }

    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByLabel("Prénom").fill("Test");
    await dialog.getByLabel("Téléphone").fill("06 12 34 56 78");

    const popupPromise = page.waitForEvent("popup");
    await dialog.getByRole("button", { name: /Continuer sur WhatsApp/ }).click();
    const popup = await popupPromise;
    await popup.waitForURL(/wa\.me\/33651664068/);

    const message = new URL(popup.url()).searchParams.get("text") ?? "";
    expect(message.toLocaleLowerCase("fr")).toContain(metier.whatsapp.toLocaleLowerCase("fr"));
    await popup.close();
  });
}
