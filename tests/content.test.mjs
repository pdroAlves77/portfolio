import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { getProjects, projectDefinitions } from '../src/content/projects.ts';
import { profile, profileCopy } from '../src/content/profile.ts';
import { messages } from '../src/content/translations.ts';
import { locales, localePath, isLocale } from '../src/lib/i18n.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const toolkit = JSON.parse(readFileSync(join(root, 'src/content/toolkit.json'), 'utf8'));
// Compare exact URL paths even on case-insensitive filesystems.
const publicAssets = new Set(readdirSync(join(root, 'public'), { recursive: true })
  .map(path => '/' + path.replaceAll('\\', '/')));

test('toolkit keeps the five approved categories and 31 unique technologies', () => {
  assert.deepEqual(toolkit.map(group => group.title), ['Frontend', 'Backend', 'Databases', 'Cloud & DevOps', 'AI & Automation']);
  const ids = toolkit.flatMap(group => group.technologies.map(technology => technology.id));
  assert.equal(ids.length, 31);
  assert.equal(new Set(ids).size, ids.length);
});

test('all technology marks resolve to a local asset or documented fallback', () => {
  for (const group of toolkit) for (const technology of group.technologies) {
    assert.match(technology.icon, /^\/brands\/[a-z0-9-]+\.svg$/);
    assert.ok(publicAssets.has(technology.icon) || publicAssets.has(technology.fallback), technology.name);
    assert.ok(['practiced', 'roadmap'].includes(technology.status));
  }
});

test('selected projects have localized content, local visuals and honest stages', () => {
  assert.deepEqual(projectDefinitions.map(p => p.slug), ['pet-scheduling', 'billing-system', 'enterprise-ai-copilot']);
  assert.deepEqual(projectDefinitions.map(p => p.stage), ['mvp', 'demo', 'planned']);
  for (const locale of locales) {
    const projects = getProjects(locale);
    assert.equal(projects.length, 3);
    for (const project of projects) assert.ok(publicAssets.has(project.visual), project.visual);
    assert.ok(projects.filter(p => p.stage !== 'demo').every(p => /concept|conceito/i.test(p.visualLabel)));
    assert.ok(projects.filter(p => p.stage === 'planned').every(p => !p.repository));
  }
});

test('Billing System uses localized screenshots and keeps the demo separate from the local backend', () => {
  for (const locale of locales) {
    const billing = getProjects(locale)[1];
    const pt = locale === 'pt-BR';
    assert.equal(billing.slug, 'billing-system');
    assert.equal(billing.category, pt ? 'Backend / Sistemas financeiros' : 'Backend / Financial systems');
    assert.equal(billing.status, pt ? 'Demo · Em desenvolvimento' : 'Demo · In development');
    assert.deepEqual(billing.stack, ['React', 'TypeScript']);
    assert.deepEqual(billing.localBackendStack, ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker']);
    assert.equal(billing.demoUrl, 'https://billing-system-demo-xi.vercel.app/');
    assert.equal(billing.repository, 'https://github.com/pdroAlves77/billing-system');
    assert.match(billing.description, pt ? /API local.*PostgreSQL.*simula a confirmação/ : /local API.*PostgreSQL.*simulates payment confirmation/);
    assert.doesNotMatch(billing.description, /Pix|\?/i);
    assert.equal(billing.features.length, 3);
    assert.match(billing.features[0], pt ? /^API local:.*vencimento/ : /^Local API:.*due date/);
    assert.match(billing.features[1], pt ? /^Demo pública:.*simuladas no navegador/ : /^Public demo:.*simulated charges in the browser/);
    assert.match(billing.features[2], pt ? /^Próximo passo:.*Pix.*webhook.*sandbox do Asaas.*duplicadas/ : /^Next:.*Pix.*webhook.*Asaas sandbox.*duplicate/);
    assert.equal([billing.description, ...billing.features].join(' ').match(/Asaas/g)?.length, 1);
    assert.match(billing.visualLabel, pt ? /sem chamadas à API/ : /without API calls/);
    assert.equal(billing.visual, pt ? '/projects/billing-system-pt.png' : '/projects/billing-system.png');
    assert.match(billing.visualLabel, pt ? /captura/i : /screenshot/i);
    assert.ok(billing.visualAlt.includes(pt ? 'R$ 26,50' : 'BRL 26.50'));
  }
});

test('locale catalogs have matching keys, labels and routes', () => {
  assert.deepEqual(Object.keys(messages.en).sort(), Object.keys(messages['pt-BR']).sort());
  assert.equal(messages.en.nav.length, messages['pt-BR'].nav.length);
  assert.equal(localePath('en'), '/en');
  assert.equal(localePath('pt-BR'), '/pt-BR');
  assert.equal(isLocale('pt-BR'), true);
  assert.equal(isLocale('es'), false);
  assert.equal(profileCopy.en.experience.contributions.length, profileCopy['pt-BR'].experience.contributions.length);
  assert.equal(getProjects('pt-BR')[2].status, 'Projeto planejado');
});

test('professional stack reflects the owner correction and separates environment exposure', () => {
  for (const tech of ['Python', 'MongoDB', 'PostgreSQL', 'Git']) assert.ok(profile.professionalStack.includes(tech));
  assert.ok(!profile.professionalStack.includes('MySQL'));
  assert.deepEqual(profile.environmentStack, ['PySpark', 'RabbitMQ', 'Jenkins']);
  for (const tech of ['AWS Glue', 'Amazon S3', 'Amazon Redshift']) assert.ok(!profile.professionalStack.includes(tech));
  assert.equal(toolkit.flatMap(g => g.technologies).find(t => t.id === 'mysql').status, 'roadmap');
});

test('profile preserves the approved identity and public profile URLs', () => {
  assert.equal(profile.handle, 'pdroalves77');
  assert.equal(new URL(profile.github).hostname, 'github.com');
  assert.equal(new URL(profile.linkedin).hostname, 'www.linkedin.com');
});
