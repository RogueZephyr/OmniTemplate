import { expect, test } from "@playwright/test";

test("landing page loads", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /production-grade, full-stack next\.js starter/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /get started/i })).toBeVisible();
});

test("login page loads", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: /sign in to omnitemplate/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /continue as guest/i })).toBeVisible();
});

test.describe("guest sign-in", () => {
  test.skip(
    process.env.PLAYWRIGHT_GUEST_SIGNIN !== "1",
    "Set PLAYWRIGHT_GUEST_SIGNIN=1 to enable guest sign-in test.",
  );

  test("redirects to dashboard", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /try as guest/i }).click();
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
  });
});
