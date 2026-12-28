import { expect, test } from '@playwright/test';

test.describe('Personal Website E2E', () => {
  test('renders English home overview and switches theme with persistence', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1, name: 'Hank Chou' })).toBeVisible();

    const themeGroup = page.getByRole('radiogroup', { name: 'Color theme selection' }).first();
    await themeGroup.getByRole('radio', { name: 'Dark' }).click();

    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 17, 17)');

    await themeGroup.getByRole('radio', { name: 'Light' }).click();
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 245, 243)');

    await page.reload();
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 245, 243)');
  });

  test('switches between English and Traditional Chinese across nested routes', async ({ page }) => {
    await page.goto('/');

    const localeGroup = page.getByRole('radiogroup', { name: 'Language selection' }).first();
    await localeGroup.getByRole('radio', { name: '繁' }).click();

    await expect(page).toHaveURL(/\/zh-tw\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant-TW');
    await expect(page.getByRole('heading', { level: 1, name: '周書漢' })).toBeVisible();

    await page.goto('/works/erp-architecture');
    await expect(page.getByRole('heading', { level: 1, name: 'ERP Architecture' })).toBeVisible();

    await page
      .getByRole('radiogroup', { name: 'Language selection' })
      .first()
      .getByRole('radio', { name: '繁' })
      .click();

    await expect(page).toHaveURL(/\/zh-tw\/works\/erp-architecture\/?$/);
    await expect(page.getByRole('heading', { level: 1, name: '企業資源規劃系統架構' })).toBeVisible();
  });

  test('filters works archive by discipline and navigates to detail pages', async ({ page }) => {
    await page.goto('/works');

    await expect(page.getByText('04 / 04 entries')).toBeVisible();

    const filterGroup = page.getByRole('radiogroup', { name: 'Filter works by discipline' });
    await filterGroup.getByRole('radio', { name: 'Engineering' }).click();
    await expect(page.getByText('02 / 04 entries')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'ERP Architecture' })).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 2, name: 'Atelier Interface System' }),
    ).toBeHidden();

    await filterGroup.getByRole('radio', { name: 'Design' }).click();
    await expect(page.getByText('01 / 04 entries')).toBeVisible();
    await page.getByRole('heading', { level: 2, name: 'Atelier Interface System' }).click();

    await expect(page).toHaveURL(/\/works\/atelier-design-system\/?$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Atelier Interface System' }),
    ).toBeVisible();
  });

  test('renders about monograph and validates contact inquiry form', async ({ page }) => {
    await page.goto('/zh-tw/about');
    await expect(page.getByRole('heading', { level: 1, name: '關於周書漢' })).toBeVisible();
    await expect(page.getByText('01 / 設計與工程原則')).toBeVisible();

    await page.goto('/');
    await page.getByRole('button', { name: 'Transmit Inquiry' }).click();
    await expect(page.getByText('This field is required.').first()).toBeVisible();

    await page.getByLabel('Name').fill('Dieter');
    await page.getByLabel('Email').fill('dieter@example.com');
    await page.getByLabel('Inquiry').fill('Reviewing Swiss grid architecture.');
    await page.getByRole('button', { name: 'Transmit Inquiry' }).click();

    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.getByRole('link', { name: 'hello@hankchou.dev' }).last()).toHaveAttribute(
      'href',
      /^mailto:hello@hankchou\.dev\?subject=/,
    );
  });

  test('opens mobile navigation sheet on narrow viewports', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Navigation' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Works/i })).toBeVisible();

    await dialog.getByRole('button', { name: 'Close navigation menu' }).click();
    await expect(dialog).toBeHidden();
  });
});
