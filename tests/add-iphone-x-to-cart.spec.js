const { test, expect } = require('@playwright/test');

test('Add iPhone X to cart and checkout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Login
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill('learning');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Wait for shop page to load
  await page.waitForSelector('text=Checkout');

  // Add iPhone X to cart
  await page.locator('app-card').filter({ hasText: 'iphone X' }).getByRole('button').click();

  // Go to checkout
  await page.getByText('Checkout').click();

  // Confirm iPhone X is in the cart
  await expect(page.getByText('iphone X')).toBeVisible();
});
