import { expect, test } from "./fixtures";

const euros = (value: string) => new RegExp(value.replace(" ", "[\\s\\u202f]"));

test("la comparaison des logiciels BTP suit la durée choisie", async ({ page }) => {
  await page.goto("/");
  const comparison = page.getByRole("region", { name: "Coût cumulé des logiciels BTP" });
  const result = comparison.getByRole("status");
  // 5 ans : EBP Bâtiment Pro 82 x 60 = 4 920 ; clé en main 2 500 + 5 x 60 = 2 800.
  await expect(comparison.getByRole("button", { name: "5 ans", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(result).toContainText(euros("2 120 €"));
  await expect(result).toContainText("EBP Bâtiment Pro");
  // 3 ans : 82 x 36 = 2 952 ; 2 500 + 5 x 36 = 2 680.
  await comparison.getByRole("button", { name: "3 ans", exact: true }).click();
  await expect(result).toContainText("272 €");
  // 2 ans : l'abonnement le plus cher reste sous le clé en main, on le dit.
  await comparison.getByRole("button", { name: "2 ans", exact: true }).click();
  await expect(result).toContainText("l’abonnement reste le plus léger");
});

test("chaque chiffre de marché renvoie à sa note de source", async ({ page }) => {
  await page.goto("/");
  for (const n of [1, 2, 3]) {
    const link = page.getByRole("link", { name: `Source ${n}`, exact: true }).first();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#note-${n}$`));
    await expect(page.locator(`#note-${n}`)).toBeInViewport();
  }
});
