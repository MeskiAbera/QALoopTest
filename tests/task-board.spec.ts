import { test, expect, Page } from '@playwright/test';
import testData from '../data/testData.json';

const BASE_URL = 'https://animated-gingersnap-8cf7f2.netlify.app/';

// ---------------- LOGIN ----------------
async function login(page: Page) {
  await page.goto(BASE_URL);

  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // wait for dashboard load
  await expect(page.getByRole('button', { name: /Web Application/i })).toBeVisible();
}

// ---------------- OPEN APPLICATION ----------------
async function openApp(page: Page, app: string) {
  if (app === 'web') {
    await page.getByRole('button', {
      name: 'Web Application Main web'
    }).click();
  } else {
    await page.getByRole('button', {
      name: 'Mobile Application Native'
    }).click();
  }
}

// ---------------- VERIFY TASK ----------------
// IMPORTANT: Tasks are GLOBAL HEADINGS in DOM (from your codegen)
async function verifyTask(page, task, tags) {
  // Wait for task anywhere on board
  await page.getByText(task).waitFor({ state: 'visible' });

  // Validate task exists
  await expect(page.getByText(task)).toBeVisible();

  // Validate tags safely
  for (const tag of tags ?? []) {
    await expect(page.getByText(tag)).toBeVisible();
  }
}

// ---------------- TEST EXECUTION (DATA DRIVEN) ----------------
for (const tc of testData) {
  test(tc.name, async ({ page }) => {
    await login(page);
    await openApp(page, tc.app);
    await verifyTask(page, tc.task, tc.column, tc.tags);
  });
}