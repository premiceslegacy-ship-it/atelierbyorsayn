import { expect, test } from "./fixtures";

test("le comparateur distingue égalité, premier mois moins cher et absence d’amortissement", async ({ page }) => {
  await page.goto("/");
  const comparator = page.getByRole("region", { name: "Comparateur indicatif de coûts" });
  await comparator.getByRole("button", { name: "Expert", exact: true }).click();
  await comparator.getByRole("button", { name: "2 ans", exact: true }).click();
  const budget = comparator.getByRole("slider", { name: "Votre budget IA estimé" });
  await budget.focus();
  await budget.press("Home");
  for (let i = 0; i < 19; i++) await budget.press("ArrowRight");
  await expect(budget).toHaveValue("19");
  const result = comparator.getByRole("status");
  // 3000 / (169 - 19) = 20 : au 20e mois les coûts sont égaux,
  // le clé en main devient strictement moins cher au 21e mois.
  await expect(result).toContainText("au 21e mois");
  await expect(result).toContainText("600 €");
  await expect(result).toContainText("en faveur du clé en main");
  await budget.press("End");
  await expect(result).toContainText("l’abonnement reste moins cher");
  await expect(result).toContainText("en faveur de l’abonnement Expert");
  await comparator.getByRole("button", { name: "Pro", exact: true }).click();
  await expect(result).toContainText("en faveur de l’abonnement Pro");
  await expect(result).toContainText("l’abonnement reste moins cher");
  await comparator.getByText("Hypothèses et différences entre les offres").click();
  await expect(comparator.getByText(/Les offres ne sont pas identiques/)).toBeVisible();
});

test("les onglets du chantier illustré se parcourent au clavier", async ({ page }) => {
  await page.goto("/");
  const chantier = page.getByRole("figure", { name: "Un chantier Atelier, du devis aux heures et aux dépenses" });
  const argent = chantier.getByRole("tab", { name: "Argent", exact: true });
  await argent.focus();
  await argent.press("ArrowRight");
  const travaux = chantier.getByRole("tab", { name: "Travaux", exact: true });
  await expect(travaux).toBeFocused();
  await expect(travaux).toHaveAttribute("aria-selected", "true");
  await expect(chantier.getByRole("tabpanel")).toContainText("1 tâche sur 3 terminée");
  await travaux.press("ArrowRight");
  await expect(chantier.getByRole("tabpanel")).toContainText("16 h au total");
  await expect(chantier.getByRole("tabpanel")).toContainText("Marc Dubois");
});
