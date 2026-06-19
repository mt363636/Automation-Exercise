import { test, expect } from '@playwright/test';

test('Submit contact form successfully', async ({ page }) => {

  // Navigate to the test website
  await page.goto('https://test.netlify.app/');

  // Fill contact form fields
  await page.locator('#name').fill('Martin Terniak');
  await page.getByRole('textbox', { name: 'Email *' }).fill('mterniak@gmail.com');
  await page.getByRole('textbox', { name: 'Phone *' }).fill('0542634305');
  await page.getByRole('textbox', { name: 'Company' }).fill('Jones Test Company');
  await page.getByRole('textbox', { name: 'Website' }).fill('https://www.google.com');

  // Bonus: Change number of employees
  await page.getByLabel('Number of Employees').selectOption('51-500');

  // Take screenshot before submitting the form
  await page.screenshot({
    path: 'before-submit.png',
    fullPage: true
  });

  // Submit the form
  await page.getByRole('button', { name: 'Request a call back' }).click();

  // Verify successful submission
  await expect(page.getByText(/thank you/i)).toBeVisible();

  console.log('Reached the thank you page successfully');
});