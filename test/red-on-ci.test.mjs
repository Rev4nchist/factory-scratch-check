import { test } from 'node:test';
import assert from 'node:assert/strict';

// Fails on purpose on a CI runner, where CI is set.
test('this check is red on the CI runner', () => {
  assert.equal(process.env.CI, undefined);
});
