import test from 'node:test';
import assert from 'node:assert/strict';
import { readLists } from '../src/contexts/listStorage.js';

test('merge legacy favorites without replacing newer metadata', () => {
  const data = {
    favorites: [{ key: 'a', title: 'Older', authors: [] }, { key: 'b', title: 'Book', authors: [] }],
    readingLists: [{ id: 'favorites', books: [{ key: 'a', title: 'New', authors: [] }] }],
  };
  const [list] = readLists({ getItem: key => JSON.stringify(data[key]) });
  assert.deepEqual(list.books, [{ key: 'a', title: 'New', authors: [] }, { key: 'b', title: 'Book', authors: [] }]);
});

test('reject corrupted storage and incomplete list structures', () => {
  for (const data of ['{', '{}', '[]', '[{"id":"favorites","books":false}]']) {
    assert.throws(() => readLists({ getItem: key => key === 'readingLists' ? data : null }));
  }
});

test('malformed books cannot reach the catalog components', () => {
  const records = JSON.stringify([{ id: 'favorites', books: [null] }]);
  assert.throws(() => readLists({ getItem: key => key === 'readingLists' ? records : null }));
});
