import { expect, test } from '@playwright/test';

const showcases = [
  { title: 'Buttons & Indicators', path: '/demo/buttons' },
  { title: 'Form Inputs', path: '/demo/forms' },
  { title: 'Lists & Cards', path: '/demo/lists' },
  { title: 'Overlays', path: '/demo/overlays' },
  { title: 'Navigation & Layout', path: '/demo/navigation' },
];

test('opens the demo page from the menu', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('ion-router-outlet ion-title')).toHaveText('Home');

  await page.locator('ion-menu-button').click();
  // Ionic ignores menu toggles while the opening animation is still running.
  await expect
    .poll(() =>
      page.locator('ion-menu').evaluate((menu) => (menu as unknown as { isOpen(): Promise<boolean> }).isOpen()),
    )
    .toBe(true);
  await page.locator('ion-menu ion-item', { hasText: 'Demo' }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.locator('ion-menu')).toBeHidden();
});

for (const { title, path } of showcases) {
  test(`opens the ${title} showcase and goes back`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) problems.push(message.text());
    });

    await page.goto('/demo');
    await page.locator('ion-item', { hasText: title }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('ion-title', { hasText: title })).toBeVisible();

    await page.locator('ion-back-button:visible').last().click();
    await expect(page).toHaveURL(/\/demo$/);
    expect(problems).toEqual([]);
  });
}

test('overlays open', async ({ page }) => {
  await page.goto('/demo/overlays');
  const item = (name: string) => page.locator('ion-item').filter({ hasText: new RegExp(`^${name}$`) });

  await item('Alert').click();
  await page.locator('ion-alert').getByText('Cancel').click();
  await expect(page.locator('ion-toast')).toBeVisible();

  await item('Action sheet').click();
  await page.locator('ion-action-sheet').getByText('Cancel').click();
  await expect(page.locator('ion-action-sheet')).toHaveCount(0);

  await item('Modal').click();
  await page.getByText('Close', { exact: true }).click();
  await expect(page.getByText('A modal covers the page')).toBeHidden();

  await item('Popover').click();
  await page.locator('ion-popover').getByText('Share').click();
  await expect(page.locator('ion-popover').getByText('Share')).toBeHidden();

  await item('Sheet modal').click();
  await expect(page.getByText('Drag the handle up')).toBeVisible();
});

test('dark mode toggle applies and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/demo');
  const html = page.locator('html');
  await expect(html).not.toHaveClass(/ion-palette-dark/);

  await page.locator('ion-toggle', { hasText: 'Dark mode' }).click();
  await expect(html).toHaveClass(/ion-palette-dark/);
  await page.reload();
  await expect(html).toHaveClass(/ion-palette-dark/);

  await page.locator('ion-toggle', { hasText: 'Dark mode' }).click();
  await expect(html).not.toHaveClass(/ion-palette-dark/);
});

test('theme follows the system until one is chosen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/demo');
  const html = page.locator('html');
  await expect(html).toHaveClass(/ion-palette-dark/);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(html).not.toHaveClass(/ion-palette-dark/);
});

test('style toggle switches between iOS and Material Design', async ({ page }) => {
  await page.goto('/demo');
  const html = page.locator('html');
  const toggle = page.locator('ion-toggle', { hasText: 'iOS style' });
  await expect(html).toHaveAttribute('mode', 'md');

  await toggle.click();
  await expect(html).toHaveAttribute('mode', 'ios');
  await expect(page).toHaveURL(/\/demo$/);

  await toggle.click();
  await expect(html).toHaveAttribute('mode', 'md');
});

test('system theme can be turned back on after choosing a theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/demo');
  const html = page.locator('html');
  const system = page.locator('ion-toggle', { hasText: 'Use system theme' });
  const dark = page.locator('ion-toggle', { hasText: 'Dark mode' });
  await expect(system).toHaveClass(/toggle-checked/);

  // Choosing a theme stops following the system.
  await dark.click();
  await expect(system).not.toHaveClass(/toggle-checked/);

  await system.click();
  await expect(html).not.toHaveClass(/ion-palette-dark/);
  await expect(dark).not.toHaveClass(/toggle-checked/);
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(html).toHaveClass(/ion-palette-dark/);
  await expect(dark).toHaveClass(/toggle-checked/);

  // Turning it off keeps the current theme, also after a reload.
  await system.click();
  await page.emulateMedia({ colorScheme: 'light' });
  await page.reload();
  await expect(system).not.toHaveClass(/toggle-checked/);
  await expect(html).toHaveClass(/ion-palette-dark/);
});

test('style can be set from the URL when none is saved', async ({ page }) => {
  await page.goto('/demo?ionic:mode=ios');
  await expect(page.locator('html')).toHaveAttribute('mode', 'ios');
});
