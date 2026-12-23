import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestLength } from '../assets/js/fit.js';

test('fit suggestions follow the published height boundaries', () => {
  for (const height of ['60', '63', '66']) assert.equal(suggestLength(height), 'short');
  for (const height of ['67', '72', '84']) assert.equal(suggestLength(height), 'long');
});

test('empty or unsupported heights do not receive a size', () => {
  assert.equal(suggestLength(''), 'pending');
  for (const height of ['other','59','66.5','invalid']) assert.equal(suggestLength(height), 'check');
});
