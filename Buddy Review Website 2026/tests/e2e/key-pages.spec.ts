import { expect, test } from "@playwright/test";

const paths = ["/th", "/th/services", "/th/case-studies", "/th/blog", "/th/contact"];

for (const path of paths) {
  test(`renders key page ${path}`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
  });
}
