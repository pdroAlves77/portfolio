import { expect, test } from '@playwright/test';

test('home renders the approved identity, projects and contacts', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Pedro\s*Alves/i);
  await expect(page.getByRole('heading', { name: 'Pet Scheduling.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Billing System.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Enterprise AI Copilot.' })).toBeVisible();
  await expect(page.getByText('Planned project', { exact: true })).toHaveCount(1);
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


test('switch language preserves the query and section and translates experience and projects', async ({ page }) => {
  await page.goto('/en?ref=portfolio#experience');
  await expect(page.getByRole('banner')).toHaveAttribute('data-active-section', 'experience');
  await page.getByRole('link', { name: 'Português (Brasil)', exact: true }).click();
  await expect(page).toHaveURL('/pt-BR?ref=portfolio#experience');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('banner')).toHaveAttribute('data-active-section', 'experience');
  await expect(page.getByRole('heading', { name: 'Experiência.', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Projetos em destaque.' })).toBeVisible();
  await expect(page.getByText('Projeto planejado', { exact: true })).toHaveCount(1);
  await expect(page.locator('#experience').getByText('PostgreSQL', { exact: true })).toBeVisible();
  await expect(page.locator('#experience').getByText('MySQL', { exact: true })).toHaveCount(0);
  await page.getByRole('tab', { name: 'IA e automação', exact: true }).click();
  await expect(page.getByRole('tabpanel').getByRole('heading')).toHaveText('IA e automação');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL('/en?ref=portfolio#experience');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Portuguese mobile layout avoids horizontal overflow', async ({ page }) => {
  await page.goto('/pt-BR');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

for (const locale of ['en', 'pt-BR']) {
  test(`Billing System is project 02 with demo and source links in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const pt = locale === 'pt-BR';
    const projects = page.locator('#work .project');
    await expect(projects).toHaveCount(3);
    await expect(projects.locator('h3')).toHaveText(['Pet Scheduling.', 'Billing System.', 'Enterprise AI Copilot.']);
    await expect(projects.locator('.project-heading > span')).toHaveText(['/ 01', '/ 02', '/ 03']);
    await expect(page.getByText('Payment Processing Platform')).toHaveCount(0);
    const card = page.getByRole('article', { name: 'Billing System.', exact: true });
    await expect(card).toHaveCount(1);
    await expect(card.getByText(pt ? 'Demo · Em desenvolvimento' : 'Demo · In development', { exact: true })).toBeVisible();
    const features = card.locator('.feature-list li');
    await expect(features).toHaveCount(3);
    const arrow = await projects.first().locator('.feature-list li').first().evaluate(item => getComputedStyle(item, '::before').content);
    expect(arrow).not.toBe('none');
    for (const feature of await features.all()) {
      await expect(feature).toBeVisible();
      expect(await feature.evaluate(item => getComputedStyle(item, '::before').content)).toBe(arrow);
    }
    await expect(card.getByRole('list', { name: pt ? 'Demo pública' : 'Public demo' }).getByRole('listitem')).toHaveText(['React', 'TypeScript']);
    const backend = card.getByRole('list', { name: pt ? /Backend local/ : /Local backend/ });
    await expect(backend.getByRole('listitem')).toHaveText(['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker']);
    const image = card.getByRole('img', { name: pt ? /Painel de cobranças/ : /Charge dashboard/ });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const layout = await card.evaluate(article => {
      const figure = article.querySelector('figure')!.getBoundingClientRect();
      const copy = article.querySelector('.project-copy')!.getBoundingClientRect();
      return { stacked: figure.bottom <= copy.top, topGap: Math.abs(figure.top - copy.top) };
    });
    if (page.viewportSize()!.width <= 760) expect(layout.stacked).toBe(true);
    else expect(layout.topGap).toBeLessThan(1);
    const demo = card.getByRole('link', { name: pt ? 'Abrir demo' : 'Open demo', exact: true });
    await expect(demo).toBeVisible();
    await expect(demo).toHaveClass('text-link');
    await expect(demo).toHaveAttribute('href', 'https://billing-system-demo-xi.vercel.app/');
    const source = card.getByRole('link', { name: pt ? 'Código-fonte' : 'Source code', exact: true });
    await expect(source).toBeVisible();
    await expect(source).toHaveAttribute('href', 'https://github.com/pdroAlves77/billing-system');
    await expect(source).toHaveClass('text-link');
    await expect(card.locator('a')).toHaveCount(2);
  });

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
    await expect(page.locator('#about, a[href="#about"]')).toHaveCount(0);
    for (const id of ['work', 'experience', 'stack']) {
      const link = nav.locator(`a[href="#${id}"]`);
      await link.focus();
      await link.click();
      await expect(page).toHaveURL(`/${locale}#${id}`);
      await expect(link).toHaveAttribute('aria-current', 'location');
      await expect(page.locator(`#${id}-heading`)).toBeInViewport();
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(header).toHaveClass(/site-header-hidden/);
    await expect(header.locator('a[href="#contact"]:visible')).toHaveAttribute('aria-current', 'location');
    await header.locator('.brand').focus();
    await expect(header.locator('.brand')).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).not.toHaveClass(/site-header-hidden/);
  });

  test(`contact navigation and accessible links in ${locale}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${locale}`);
    const name = locale === 'en' ? 'Contact' : 'Contato';
    const header = page.getByRole('banner');
    await expect(header).toHaveAttribute('data-active-section', 'home');
    await header.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(`/${locale}#contact`);
    const footer = page.getByRole('contentinfo', { name, exact: true });
    await expect(footer.getByRole('heading', { level: 2, name, exact: true })).toBeInViewport();
    await expect(footer.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/pdroalves77/');
    await expect(footer.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/pdroAlves77');
    if (await footer.locator('a[href^="mailto:"]').count()) {
      const email = footer.getByRole('link', { name: locale === 'en' ? /^Email / : /^E-mail / });
      await expect(email).toHaveAttribute('href', `mailto:${await email.locator('.contact-detail').textContent()}`);
    } else {
      await expect(footer.locator('.contact-unconfigured')).toBeVisible();
    }
    await footer.getByRole('link', { name: locale === 'en' ? 'Back to top' : 'Voltar ao topo' }).click();
    await expect(page).toHaveURL(`/${locale}#home`);
    await expect(header).toHaveAttribute('data-active-section', 'home');
  });
}
