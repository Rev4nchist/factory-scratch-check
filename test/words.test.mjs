import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords } from '../src/words.js';

test('countWords counts the words of a text', () => {
  assert.equal(countWords('one two  three\nfour'), 4);
});

test('countWords gives 0 for a text with no word', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \n\t'), 0);
});
