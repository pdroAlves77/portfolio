import { expect, test } from '@playwright/test';

test('home renders the approved identity, projects and contacts', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Pedro\s*Alves/i);
  await expect(page.getByRole('heading', { name: 'Pet Scheduling.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Payment Processing Platform.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Enterprise AI Copilot.' })).toBeVisible();
  await expect(page.getByText('Planned project', { exact: true })).toHaveCount(2);
  await expect(page.getByText('Poly Radar')).toHaveCount(0);
  await expect(page.locator('#contact').getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', /linkedin\.com/);
});

test('tabs work by pointer and keyboard, and selected marks load', async ({ page }) => {
  await page.goto('/en#stack');
  for (const name of ['Frontend', 'Backend', 'Databases', 'Cloud & DevOps', 'AI & Automation']) {
    await page.getByRole('tab', { name, exact: true }).click();
    await expect(page.getByRole('tabpanel')).toBeVisible();
    await expect(page.getByRole('tabpanel').getByRole('heading')).toHaveText(name);
    await expect.poll(async () => page.getByRole('tabpanel').locator('img').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  }
  const active = page.getByRole('tab', { name: 'AI & Automation' });
  await active.focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('tab', { name: 'Frontend' })).toBeFocused();
  await expect(page.getByRole('tab', { name: 'Frontend' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: 'AI & Automation' })).toHaveAttribute('aria-selected', 'true');
});

test('layout avoids horizontal overflow', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});


test('switch language preserves the section and translates experience and projects', async ({ page }) => {
  await page.goto('/en#experience');
  await page.getByRole('link', { name: 'Português (Brasil)', exact: true }).click();
  await expect(page).toHaveURL(/\/pt-BR#experience$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { name: 'Experiência.', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Projetos em destaque.' })).toBeVisible();
  await expect(page.getByText('Projeto planejado', { exact: true })).toHaveCount(2);
  await expect(page.locator('#experience').getByText('PostgreSQL', { exact: true })).toBeVisible();
  await expect(page.locator('#experience').getByText('MySQL', { exact: true })).toHaveCount(0);
  await page.getByRole('tab', { name: 'IA e automação', exact: true }).click();
  await expect(page.getByRole('tabpanel').getByRole('heading')).toHaveText('IA e automação');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Portuguese mobile layout avoids horizontal overflow', async ({ page }) => {
  await page.goto('/pt-BR');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

for (const locale of ['en', 'pt-BR']) {
  test(`header tracks scroll and anchor navigation in ${locale}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${locale}`);
    const header = page.locator('.site-header');
    const nav = page.locator('.desktop-nav:visible, .mobile-nav:visible');
    await expect(header).toHaveAttribute('data-active-section', 'home');
    await expect(header).not.toHaveClass(/site-header-hidden/);
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect(header).toHaveClass(/site-header-hidden/);
    await page.evaluate(() => window.scrollBy(0, -5));
    await expect(header).toHaveClass(/site-header-hidden/);
    await page.evaluate(() => window.scrollBy(0, -50));
    await expect(header).not.toHaveClass(/site-header-hidden/);
    await nav.locator('a[href="#about"]').click();
    await expect(page).toHaveURL(/#about$/);
    await expect(nav.locator('a[href="#about"]')).toHaveAttribute('aria-current', 'location');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(header).toHaveClass(/site-header-hidden/);
    await header.locator('.brand').focus();
    await expect(header.locator('.brand')).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).not.toHaveClass(/site-header-hidden/);
  });
}
