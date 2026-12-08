import { expect, test } from "./fixtures";

for (const width of [320, 360, 375, 390, 834, 1440]) {
  test(`fragments et montants lisibles dans les vignettes à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('[data-vignette="allocation"]')).toBeVisible();
    const geometry = await page.evaluate(() => {
      return [...document.querySelectorAll<HTMLElement>("#produit [data-vignette]")].map(scene => {
        scene.scrollIntoView({ block: "center", behavior: "instant" });
        const bounds = scene.getBoundingClientRect();
        const focus = [...scene.querySelectorAll<HTMLElement>("[data-vignette-focus]")];
        const surfaces = [...scene.querySelectorAll<HTMLElement>("[data-vignette-surface]")];
        const collisions = surfaces.flatMap((first, index) => surfaces.slice(index + 1).filter(second => {
          const a = first.getBoundingClientRect(), b = second.getBoundingClientRect();
          return Math.min(a.right, b.right) > Math.max(a.left, b.left)
            && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top);
        }).map(second => [first.textContent, second.textContent]));
        if (!focus.length) throw new Error("Missing focal fragment");
        return {
          kind: scene.dataset.vignette,
          bounds: { left: bounds.left, right: bounds.right, top: bounds.top, bottom: bounds.bottom },
          fragments: focus.map(element => {
            const rect = element.getBoundingClientRect();
            return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
          }),
          collisions,
          obscured: focus.filter(element => {
            const rect = element.getBoundingClientRect();
            const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
            return !hit || !element.contains(hit);
          }).map(element => element.textContent),
          overflowingText: focus.flatMap(element => [element, ...element.querySelectorAll<HTMLElement>("strong,b")])
            .filter(element => element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1)
            .map(element => element.textContent),
        };
      });
    });
    for (const scene of geometry) {
      expect(scene.overflowingText, scene.kind).toEqual([]);
      expect(scene.obscured, scene.kind).toEqual([]);
      expect(scene.collisions, scene.kind).toEqual([]);
      for (const fragment of scene.fragments) {
        expect(fragment.left, scene.kind).toBeGreaterThanOrEqual(scene.bounds.left);
        expect(fragment.right, scene.kind).toBeLessThanOrEqual(scene.bounds.right);
        expect(fragment.top, scene.kind).toBeGreaterThanOrEqual(scene.bounds.top);
        expect(fragment.bottom, scene.kind).toBeLessThanOrEqual(scene.bounds.bottom);
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
