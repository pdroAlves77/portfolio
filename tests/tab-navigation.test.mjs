import test from 'node:test';
import assert from 'node:assert/strict';
import { nextTabIndex } from '../src/lib/tab-navigation.ts';

test('arrow keys wrap across the five categories', () => {
  assert.equal(nextTabIndex('ArrowDown', 4, 5), 0);
  assert.equal(nextTabIndex('ArrowLeft', 0, 5), 4);
  assert.equal(nextTabIndex('ArrowRight', 2, 5), 3);
  assert.equal(nextTabIndex('ArrowUp', 3, 5), 2);
});
test('Home and End jump to the first and last category', () => {
  assert.equal(nextTabIndex('Home', 3, 5), 0);
  assert.equal(nextTabIndex('End', 0, 5), 4);
});
test('unhandled keys and invalid indices do not alter selection', () => {
  assert.equal(nextTabIndex('Tab', 2, 5), null);
  assert.equal(nextTabIndex('ArrowDown', 0, 0), null);
  assert.equal(nextTabIndex('Home', 9, 5), null);
});
