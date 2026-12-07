import { expect, test as base } from "@playwright/test";

export const test = base.extend<{ isolatedNetwork: void }>({
  isolatedNetwork: [async ({ context }, use) => {
    await context.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === "127.0.0.1" || url.hostname === "localhost" || url.hostname === "[::1]") {
        return route.continue();
      }
      return route.abort("blockedbyclient");
    });
    await use();
  }, { auto: true }],
});

export { expect };
