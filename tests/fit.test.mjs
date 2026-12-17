import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestLength } from '../fit.js';

test('fit suggestions follow the published height boundaries', () => {
  for (const height of ['60', '63', '66']) assert.equal(suggestLength(height, 'confirmed'), 'short');
  for (const height of ['67', '72', '84']) assert.equal(suggestLength(height, 'confirmed'), 'long');
});

test('missing answers and unconfirmed setups do not receive a size', () => {
  assert.equal(suggestLength('', 'confirmed'), 'pending');
  assert.equal(suggestLength('65', ''), 'pending');
  assert.equal(suggestLength('65', 'none'), 'needsBelt');
  assert.equal(suggestLength('70', 'unknown'), 'check');
  for (const height of ['other','59','66.5','invalid']) assert.equal(suggestLength(height, 'confirmed'), 'check');
});
