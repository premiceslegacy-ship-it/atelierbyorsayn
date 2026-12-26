import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

type MetaProbe = { scriptRequests: number; imageRequests: number; commands: Array<{ command: string; name: string }> };

async function observeMeta(page: Page): Promise<MetaProbe> {
  const probe: MetaProbe = { scriptRequests: 0, imageRequests: 0, commands: [] };
  await page.exposeFunction("__captureMetaCommand", (command: string, name: string) => {
    probe.commands.push({ command, name });
  });
  await page.route("**://connect.facebook.net/**", (route) => {
    probe.scriptRequests += 1;
    return route.fulfill({ contentType: "application/javascript", body: `(() => {
      const pixel = window.fbq;
      pixel.callMethod = (command, name) => window.__captureMetaCommand(command, String(name));
      for (const args of pixel.queue.splice(0)) pixel.callMethod(...args);
    })();` });
  });
  await page.route("**://www.facebook.com/tr*", (route) => {
    probe.imageRequests += 1;
    return route.fulfill({ contentType: "image/gif", body: "" });
  });
  return probe;
}

const tracked = (probe: MetaProbe, event: string) => probe.commands.filter(({ command, name }) => command === "track" && name === event).length;
const notice = (page: Page) => page.getByRole("region", { name: "Confidentialité et publicités" });

async function submitContact(page: Page) {
  await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Parler à Samuel", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Prénom", { exact: true }).fill("Qualification");
  await dialog.getByLabel("Téléphone ou e-mail", { exact: true }).fill("06 12 34 56 78");
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("button", { name: "Continuer sur WhatsApp", exact: true }).click(),
  ]);
  await popup.waitForURL(/wa\.me\/33651664068/);
  await popup.close();
  await dialog.getByRole("button", { name: "Fermer", exact: true }).click();
}

test.beforeEach(async ({ context, page }) => {
  await context.route("https://wa.me/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Brouillon WhatsApp de qualification</title>" }));
  await page.route("**/api/lead", (route) => route.fulfill({ contentType: "application/json", body: "{}" }));
});

test("Meta attend un accord, puis compte les pages et une capture réussie une seule fois", async ({ page }) => {
  const probe = await observeMeta(page);
  await page.clock.install();
  await page.goto("/");
  await expect(notice(page)).toBeVisible();
  await page.keyboard.press("Tab");
  await page.clock.fastForward(20_000);
  expect(probe.scriptRequests + probe.imageRequests).toBe(0);
  await notice(page).getByRole("button", { name: "Accepter", exact: true }).click();
  await expect.poll(() => tracked(probe, "PageView")).toBe(1);
  expect(probe.scriptRequests).toBe(1);
  await page.getByRole("link", { name: /électricien/i }).first().click();
  await page.waitForURL(/electricien/);
  await expect.poll(() => tracked(probe, "PageView")).toBe(2);
  await submitContact(page);
  await expect.poll(() => tracked(probe, "Lead")).toBe(1);
  expect(tracked(probe, "Contact")).toBe(0);
});

test("refuser reste compatible avec un contact, persiste et peut être modifié puis retiré", async ({ page, context }) => {
  const probe = await observeMeta(page);
  await page.goto("/");
  await notice(page).getByRole("button", { name: "Refuser", exact: true }).click();
  await submitContact(page);
  expect(probe.scriptRequests + probe.imageRequests).toBe(0);
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(notice(page)).not.toBeVisible();
  await page.getByRole("button", { name: "Cookies publicitaires", exact: true }).click();
  await notice(page).getByRole("button", { name: "Accepter", exact: true }).click();
  await expect.poll(() => tracked(probe, "PageView")).toBe(1);
  expect(tracked(probe, "Lead")).toBe(0);
  await context.addCookies(["_fbp", "_fbc"].map((name) => ({ name, value: "qualification", url: page.url() })));
  await page.getByRole("button", { name: "Cookies publicitaires", exact: true }).click();
  await notice(page).getByRole("button", { name: "Refuser", exact: true }).click();
  await expect.poll(async () => (await context.cookies()).filter(({ name }) => name === "_fbp" || name === "_fbc")).toEqual([]);
  await submitContact(page);
  expect(tracked(probe, "Lead")).toBe(0);
  expect(probe.scriptRequests).toBe(1);
});

test("une capture refusée par le serveur ouvre le brouillon WhatsApp sans compter un Lead", async ({ page }) => {
  const probe = await observeMeta(page);
  await page.route("**/api/lead", (route) => route.fulfill({ status: 500, contentType: "application/json", body: "{}" }));
  await page.goto("/");
  await notice(page).getByRole("button", { name: "Accepter", exact: true }).click();
  await expect.poll(() => tracked(probe, "PageView")).toBe(1);
  await submitContact(page);
  await expect.poll(() => tracked(probe, "Contact")).toBe(1);
  expect(tracked(probe, "Lead")).toBe(0);
});

test("un accord qui expire dans la page ouverte révoque Meta sans navigation", async ({ page }) => {
  const probe = await observeMeta(page);
  await page.clock.install({ time: new Date("2026-12-07T12:00:00Z") });
  await page.addInitScript(() => {
    localStorage.setItem("atelier:marketing-consent:v1", JSON.stringify({ choice: "granted", expiresAt: Date.now() + 5_000 }));
  });
  await page.goto("/");
  await expect.poll(() => tracked(probe, "PageView")).toBe(1);
  await page.evaluate(() => { document.cookie = "_fbp=qualification; Path=/"; });
  await page.clock.fastForward(5_001);
  await expect(notice(page)).toBeVisible();
  await expect.poll(() => probe.commands.filter(({ command }) => command === "consent").at(-1)?.name).toBe("revoke");
  expect(await page.evaluate(() => document.cookie)).not.toContain("_fbp=");
  expect(probe.scriptRequests).toBe(1);
});

test("un accord expiré ne recharge pas le SDK", async ({ page }) => {
  const probe = await observeMeta(page);
  await page.clock.install({ time: new Date("2026-12-07T12:00:00Z") });
  await page.goto("/");
  await notice(page).getByRole("button", { name: "Accepter", exact: true }).click();
  await expect.poll(() => tracked(probe, "PageView")).toBe(1);
  await page.clock.setFixedTime(new Date("2027-06-07T12:00:00Z"));
  await page.reload();
  await expect(notice(page)).toBeVisible();
  expect(probe.scriptRequests).toBe(1);
  expect(tracked(probe, "PageView")).toBe(1);
});

test("Global Privacy Control bloque Meta et l’acceptation", async ({ page }) => {
  const probe = await observeMeta(page);
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true }));
  await page.goto("/");
  await page.getByRole("button", { name: "Cookies publicitaires", exact: true }).click();
  await expect(notice(page).getByRole("button", { name: "Accepter", exact: true })).toBeDisabled();
  expect(probe.scriptRequests + probe.imageRequests).toBe(0);
});

test.describe("sans JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("aucun pixel de repli ne transmet de consultation", async ({ page }) => {
    let requests = 0;
    await page.route("**://*.facebook.com/**", (route) => { requests += 1; return route.fulfill({ body: "" }); });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(requests).toBe(0);
  });
});
