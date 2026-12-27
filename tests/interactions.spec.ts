/// <reference lib="es2024.promise" />
import { expect, test } from "./fixtures";

for (const width of [390, 1280]) {
  test(`contact clavier et retour au déclencheur à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const trigger = page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true });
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

test("la navigation Produit montre les fonctions et le CTA ouvre le contact", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navigation principale" });
  await nav.getByRole("link", { name: "Fonctionnalités", exact: true }).click();
  await expect(page).toHaveURL(/#produit$/);
  await expect(page.locator("#produit")).toBeInViewport();


  await nav.getByRole("button", { name: "Parler à Samuel", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});
test("la démo du devis se rejoue en local, sans appel API", async ({ page }) => {
  const apiCalls: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/api/")) apiCalls.push(request.url());
  });
  await page.goto("/");
  const demo = page.getByRole("group", { name: "Démonstration locale du devis" });
  const status = demo.getByRole("status");
  const next = demo.getByRole("button", { name: "Un autre chantier" });
  await next.click();
  await expect(status).toContainText("Vous parlez");
  await expect(status).toContainText("Brouillon. Total HT : 1 972,00 €", { timeout: 8000 });
  await demo.getByRole("button", { name: "Vérifier et envoyer" }).click();
  await expect(status).toContainText("Envoi simulé. Aucun devis envoyé.");
  expect(apiCalls).toEqual([]);
  // Le chantier suivant redicte, au clavier aussi.
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(status).toContainText("Vous parlez");
});

test("changer la mesure après signature exige une nouvelle validation, même en mouvement réduit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Refuser", exact: true }).click();
  const scene = page.locator("#envoyer");
  const send = scene.getByRole("button", { name: "Vérifier et envoyer" });
  await send.click();
  await expect(scene.getByText("Sophie Martin a signé")).toBeVisible();
  await page.getByRole("slider", { name: "Longueur du mur, en centimètres" }).press("ArrowLeft");
  await expect(scene.getByText("Sophie Martin a signé")).not.toBeVisible();
  await expect(send).toBeEnabled();
  await expect(page.locator("#chiffrer")).toContainText("424,73 €");
  await send.click();
  await expect(scene.getByRole("img", { name: /Devis signé/ })).toHaveAccessibleName(/4 671,98 € TTC/);
  await expect(page.locator("#factures article").first()).toContainText("4 671,98 €");
});

test("les heures suivent le jour choisi et la relance reste une simulation locale", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET" || new URL(request.url()).pathname.startsWith("/api/")) requests.push(request.url());
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Refuser", exact: true }).click();
  const follow = page.locator("#suivre");
  const hours = follow.locator("#heures");
  const shower = follow.getByRole("button", { name: /Douche, le 29 décembre/ });
  await shower.press("Enter");
  await expect(shower).toHaveAttribute("aria-pressed", "true");
  await expect(hours.locator("p")).toContainText("8 h");
  await expect(hours.getByRole("listitem").filter({ hasText: "Julien" })).toContainText("0 h");
  await expect(hours.getByRole("listitem").filter({ hasText: "Marc" })).toContainText("8 h");
  await shower.press("Space");
  await expect(hours.locator("p")).toContainText("32 h");
  const send = follow.getByRole("button", { name: "Envoyer la relance" });
  await expect(send).toHaveAccessibleDescription(/sans envoi réel/);
  await send.click();
  await expect(follow.getByText("Envoyée", { exact: true })).toBeVisible();
  const replay = follow.getByRole("button", { name: "Rejouer la relance" });
  await expect(replay).toBeFocused();
  await expect(replay).toHaveAccessibleDescription(/Aucun message envoyé/);
  await replay.press("Enter");
  await expect(send).toBeEnabled();
  await expect(send).toBeFocused();
  expect(requests).toEqual([]);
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
    const trigger = page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Prénom", { exact: true }).fill("Qualification");
    await dialog.getByLabel("Téléphone ou e-mail", { exact: true }).fill("06 12 34 56 78");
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

test("les champs obligatoires expliquent le blocage et les précisions restent facultatives", async ({ page, context }) => {
  let captured: Record<string, unknown> | undefined;
  await page.route("**/api/lead", (route) => {
    captured = route.request().postDataJSON();
    return route.fulfill({ contentType: "application/json", body: "{}" });
  });
  await context.route("https://wa.me/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Brouillon isolé</title>" }));
  await page.goto("/?utm_source=atelier-test&utm_campaign=demande-verif");
  await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Entreprise", { exact: true })).not.toBeVisible();
  await dialog.getByRole("button", { name: "Continuer sur WhatsApp", exact: true }).click();
  await expect(dialog.getByText("Indiquez votre prénom.", { exact: true })).toBeVisible();
  await expect(dialog.getByLabel("Prénom", { exact: true })).toHaveAttribute("aria-invalid", "true");
  await expect(dialog.getByLabel("Téléphone ou e-mail", { exact: true })).toHaveAttribute("aria-invalid", "true");
  expect(captured).toBeUndefined();
  await dialog.getByLabel("Prénom", { exact: true }).fill("Julien");
  await dialog.getByLabel("Téléphone ou e-mail", { exact: true }).fill("06 12 34 56 78");
  const optional = dialog.locator("summary");
  await optional.click();
  await dialog.getByLabel("Entreprise", { exact: true }).fill("Entreprise de démonstration");
  await dialog.getByLabel("Métier", { exact: true }).selectOption("Électricien");
  await optional.click();
  await expect(dialog.getByLabel("Entreprise", { exact: true })).not.toBeVisible();
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("button", { name: "Continuer sur WhatsApp", exact: true }).click(),
  ]);
  await popup.waitForURL(/wa\.me\/33651664068/);
  expect(captured).toMatchObject({ prenom: "Julien", telephone: "06 12 34 56 78", email: "", entreprise: "Entreprise de démonstration", metier: "Électricien" });
  expect(captured).toMatchObject({ page: "/", utm_source: "atelier-test", utm_campaign: "demande-verif" });
  await popup.close();
});
test("un e-mail seul part sous la clé email", async ({ page, context }) => {
  let captured: Record<string, unknown> | undefined;
  await page.route("**/api/lead", (route) => {
    captured = route.request().postDataJSON();
    return route.fulfill({ contentType: "application/json", body: "{}" });
  });
  await context.route("https://wa.me/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Brouillon isolé</title>" }));
  await page.goto("/");
  await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Prénom", { exact: true }).fill("Lina");
  await dialog.getByLabel("Téléphone ou e-mail", { exact: true }).fill("lina@example.fr");
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("button", { name: "Continuer sur WhatsApp", exact: true }).click(),
  ]);
  await popup.waitForURL(/wa\.me\/33651664068/);
  expect(captured).toMatchObject({ key: "general", telephone: "", email: "lina@example.fr" });
  await popup.close();
});
