import { expect, test } from "@playwright/test";

test("brand lead form validates required campaign fields", async ({ page }) => {
  await page.goto("/th/contact");

  await page.getByLabel("ชื่อ").fill("Marketing Manager");
  await page.getByLabel("อีเมล").fill("marketing@example.com");
  await page.getByLabel("รายละเอียด").fill("We want to plan a measurable creator campaign.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /ส่งข้อมูล/ }).click();

  await expect(page.getByText("Company is required for brand inquiries")).toBeVisible();
  await expect(page.getByText("Campaign goal is required for brand inquiries")).toBeVisible();
});
