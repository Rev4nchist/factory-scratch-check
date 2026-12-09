import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The branch rule needs two status checks: "checks" and "gitleaks".
test('the CI workflow defines a job named checks', () => {
  const text = readFileSync('.github/workflows/ci.yml', 'utf8');
  assert.match(text, /^ {2}checks:/m);
});

test('the secret scan workflow defines a job named gitleaks', () => {
  const text = readFileSync('.github/workflows/gitleaks.yml', 'utf8');
  assert.match(text, /^ {2}gitleaks:/m);
});
