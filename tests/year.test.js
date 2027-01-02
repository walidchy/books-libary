import test from 'node:test';
import assert from 'node:assert/strict';
import { finish, finishedIn, pace, readGoal } from '../src/utils/year.js';

test('a finished book keeps its day and counts for that year only', () => {
  const books = [finish({ key: 'a' }, new Date(2026, 11, 31, 23, 50)), finish({ key: 'b' }, new Date(2027, 0, 1, 0, 10)), { key: 'old' }];
  assert.equal(books[0].finishedOn, '2026-12-31');
  assert.deepEqual(finishedIn(books, 2027).map(({ key }) => key), ['b']);
});

test('the pace is even on new year and asks for the whole goal at the end', () => {
  assert.equal(pace(0, 12, new Date(2027, 0, 2)), 0);
  assert.equal(pace(1, 12, new Date(2027, 0, 2)), 1);
  assert.equal(pace(6, 12, new Date(2027, 6, 3)), 0);
  assert.equal(pace(3, 12, new Date(2027, 6, 3)), -3);
  assert.equal(pace(11, 12, new Date(2027, 11, 31, 23)), 0);
});

test('a goal is a whole number of books, whatever was stored', () => {
  assert.equal(readGoal('24'), 24);
  assert.equal(readGoal('4000'), 99);
  for (const strange of [null, '', 'many', '-3', '0']) assert.equal(readGoal(strange), 12);
});
