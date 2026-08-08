import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://127.0.0.1:3000');
  await expect(page.getByRole('heading', { name: 'Raw Data Table' })).toBeVisible();
});

test('shows the page title', async ({ page }) => {
  await expect(page).toHaveTitle(/Raw Data/i);
});

test('renders exactly 25 data rows', async ({ page }) => {
  await expect(page.locator('tbody tr')).toHaveCount(25);
  await expect(page.getByTestId('record-count')).toHaveText('Total Records: 25');
});

test('all names contain only letters and spaces', async ({ page }) => {
  const names = await page.locator('td[data-column="name"]').allTextContents();

  names.forEach((name) => {
    expect(name.trim()).toMatch(/^[A-Za-z ]+$/);
  });
});

test('all emails are present and not null', async ({ page }) => {
  const emails = await page.locator('td[data-column="email"]').allTextContents();

  emails.forEach((email) => {
    const value = email.trim().toLowerCase();
    expect(value).not.toBe('');
    expect(value).not.toBe('null');
  });
});

test('all emails follow a basic email format', async ({ page }) => {
  const emails = await page.locator('td[data-column="email"]').allTextContents();

  emails.forEach((email) => {
    expect(email.trim()).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
