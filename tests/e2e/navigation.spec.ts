import { expect, test } from "@playwright/test";

test("localized homepage navigation reaches core pages", async ({ page }) => {
  await page.goto("/th");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "บริการ" }).click();
  await expect(page).toHaveURL(/\/th\/services$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.getByRole("link", { name: "บทความ" }).click();
  await expect(page).toHaveURL(/\/th\/blog$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
