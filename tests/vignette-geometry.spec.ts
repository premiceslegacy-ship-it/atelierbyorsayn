import { expect, test } from "./fixtures";

for (const width of [320, 360, 375, 390, 834, 1440]) {
  test(`agenda entier et facture reliée aux deux chantiers à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const geometry = await page.evaluate(() => {
      const box = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`Missing vignette element: ${selector}`);
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, centerY: rect.top + rect.height / 2 };
      };
      const amount = document.querySelector<HTMLElement>('[class*="_original_"] b');
      if (!amount) throw new Error("Missing invoice amount");
      return {
        scene: box('[class*="_planningScene_"]'),
        agenda: box('[class*="_agenda_"]'),
        invoice: box('[class*="_original_"]'),
        connector: box('[class*="_splitConnector_"]'),
        invoiceAmountFits: amount.scrollWidth <= amount.clientWidth + 1,
        lines: [box('[class*="_splitConnector_"] > i'), box('[class*="_splitConnector_"] > span')],
        cards: [box('[class*="_allocations_"] > div:first-child'), box('[class*="_allocations_"] > div:nth-child(2)')],
      };
    });
    expect(geometry.agenda.top).toBeGreaterThanOrEqual(geometry.scene.top);
    expect(geometry.agenda.bottom).toBeLessThanOrEqual(geometry.scene.bottom);
    expect(geometry.agenda.left).toBeGreaterThanOrEqual(geometry.scene.left);
    expect(geometry.agenda.right).toBeLessThanOrEqual(geometry.scene.right);
    expect(geometry.invoice.right).toBeGreaterThanOrEqual(geometry.connector.left);
    expect(geometry.invoiceAmountFits).toBe(true);
    for (let index = 0; index < 2; index++) {
      expect(Math.abs(geometry.lines[index].right - geometry.cards[index].left)).toBeLessThanOrEqual(1);
      expect(Math.abs(geometry.lines[index].centerY - geometry.cards[index].centerY)).toBeLessThanOrEqual(1.5);
    }
  });
}
