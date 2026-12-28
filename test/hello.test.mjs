import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hello } from '../src/index.js';

test('hello greets the given name', () => {
  assert.equal(hello('Ada'), 'hello Ada');
});

test('hello with no name greets the world', () => {
  assert.equal(hello(), 'hello world');
});
