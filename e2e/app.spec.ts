import { test, expect } from '@playwright/test';
import { rick, morty, charactersResponse } from './fixtures';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const path = url.pathname;
    const id = path.split('/').filter(Boolean).at(-1);

    if (id && /^\d+$/.test(id)) {
      const character = [rick, morty].find((item) => item.id === Number(id));

      await route.fulfill({
        status: character ? 200 : 404,
        contentType: 'application/json',
        body: JSON.stringify(character ?? { error: 'Character not found' }),
      });

      return;
    }

    const pageNumber = Number(url.searchParams.get('page') || 1);
    const query = url.searchParams.get('name') || '';

    let results = pageNumber === 1 ? [rick] : [morty];

    if (query) {
      results = [rick, morty].filter((character) =>
        character.name.toLowerCase().includes(query.toLowerCase()),
      );
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(charactersResponse(results, pageNumber)),
    });
  });
});

test('paginates the character list', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('button', { name: '>' }).click();

  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
});

test('opens and closes character details', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('link', { name: 'Show' }).click();

  await expect(page).toHaveURL(/\/1\?/);
  await expect(page.getByText('Status: Alive')).toBeVisible();
  await expect(page.getByText('Species: Human')).toBeVisible();

  await page.getByRole('button', { name: 'Close' }).click();

  await expect(page).toHaveURL(/\/\?page=1/);
  await expect(page.getByText('Status: Alive')).not.toBeVisible();
});

test('searches for characters', async ({ page }) => {
  await page.goto('/');

  await page.locator('input[name="query"]').fill('Morty');
  await page.locator('form').getByRole('button').click();

  await expect(page).toHaveURL(/search=Morty/);
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).not.toBeVisible();
});

test('shows 404 page for unknown routes', async ({ page }) => {
  await page.goto('/this-route-does-not-exist');

  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();

  await expect(page.getByRole('button', { name: 'Back' })).toBeVisible();
});
