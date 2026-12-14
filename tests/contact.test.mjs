import test from 'node:test';
import assert from 'node:assert/strict';
import { contactEmail, siteUrl } from '../src/lib/contact.ts';

test('email is optional and rejects malformed values or query injection', () => {
  assert.equal(contactEmail(undefined), null);
  assert.equal(contactEmail('not-an-email'), null);
  assert.equal(contactEmail('a@b.com?subject=x'), null);
  assert.equal(contactEmail(' person@example.com '), 'person@example.com');
});
test('site URL rejects unsupported protocols and normalizes the origin', () => {
  assert.equal(siteUrl('javascript:alert(1)'), undefined);
  assert.equal(siteUrl('https://a:b@example.com'), undefined);
  assert.equal(siteUrl('https://example.com/path?q=1')?.href, 'https://example.com/');
});
