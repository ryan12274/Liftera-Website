import test from 'node:test';
import assert from 'node:assert/strict';
import { VARIANTS, totalBeforeTax } from '../assets/js/cart-data.js';

test('flat shipping applies once across quantities and lengths', () => {
  const items = VARIANTS.map(({ id }) => ({ id, quantity: 1 }));
  assert.equal(totalBeforeTax([]), 0);
  assert.equal(totalBeforeTax(items.slice(0, 1)), 3599);
  assert.equal(totalBeforeTax(items), 6398);
  assert.equal(totalBeforeTax([{ ...items[0], quantity: 20 }]), 56780);
});
