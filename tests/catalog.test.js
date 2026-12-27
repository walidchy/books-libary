import test from 'node:test';
import assert from 'node:assert/strict';
import { readPage, searchParams, starterBooks } from '../src/utils/catalog.js';

const fiction = { subject: 'fiction', term: '', author: '' };

test('browse requests use a subject filter, while title and author stay independent', () => {
  const fields = searchParams(fiction);
  assert.equal(fields.subject, 'fiction');
  assert.equal(fields.q, undefined);
  assert.equal(fields.limit, 20);
  assert.equal(fields.offset, undefined);
  assert.ok(!fields.fields.includes('isbn'));
  const search = searchParams({ ...fiction, term: 'Emma', author: 'Jane Austen' }, 20);
  assert.equal(search.q, 'Emma');
  assert.equal(search.author, 'Jane Austen');
  assert.equal(search.subject, undefined);
  assert.equal(search.offset, 20);
});

test('all six starter shelves contain real work references with stable list keys', () => {
  for (const subject of ['fiction', 'science', 'history', 'technology', 'romance', 'education']) {
    const books = starterBooks({ ...fiction, subject });
    assert.ok(books.length >= 12);
    assert.equal(new Set(books.map(b => b.key)).size, books.length);
    for (const book of books) {
      assert.ok(book.subjects.includes(subject));
      assert.match(book.key, /^OL\d+W$/);
      assert.ok(book.title && book.authors.length);
      assert.equal(book.infoLink, 'https://openlibrary.org/works/' + book.key);
    }
  }
});

test('offline search supports shortcuts and combined filters without returning unrelated books', () => {
  for (const term of ['Jane Eyre', 'Moby Dick', 'The Odyssey']) {
    assert.ok(starterBooks({ ...fiction, term }).some(b => b.title === term));
  }
  assert.deepEqual(starterBooks({ ...fiction, term: 'EMMA', author: 'austen' }).map(b => b.key), ['OL66513W']);
  assert.ok(starterBooks({ ...fiction, author: 'Bronte' }).some(b => b.title === 'Jane Eyre'));
  assert.equal(starterBooks({ ...fiction, term: 'Emma', author: 'Homer' }).length, 0);
  assert.ok(starterBooks({ ...fiction, term: 'science' }).some(b => b.subjects.includes('science')));
});

test('live pagination counts consumed records and shares the local work ID', () => {
  const page = readPage({ docs: [{ key: '/authors/OL1A' }, { key: '/works/OL66513W', title: 'Emma', author_name: ['Jane Austen'] }], num_found: 24 }, 20);
  assert.equal(page.next, 22);
  assert.equal(page.hasMore, true);
  assert.equal(page.books[0].key, starterBooks({ ...fiction, term: 'Emma' })[0].key);
  assert.equal(page.books.length, 1);
});

test('zero matches are different from service errors and incomplete results', () => {
  assert.deepEqual(readPage({ docs: [], numFound: 0 }), { books: [], next: 0, total: 0, hasMore: false });
  for (const bad of [null, { detail: 'Unavailable' }, { docs: [null] }, { docs: [], numFound: 4 }]) {
    assert.throws(() => readPage(bad));
  }
});

test('checked years replace the wrong ones Open Library gives for the same work', () => {
  const { books } = readPage({ docs: [
    { key: '/works/OL258902W', title: 'Macbeth', first_publish_year: 1508 },
    { key: '/works/OL26446888W', title: 'The Odyssey', first_publish_year: 1946 },
    { key: '/works/OL1W', title: 'Another book', first_publish_year: 1999 },
  ], numFound: 3 });
  assert.deepEqual(books.map(b => b.firstPublishYear), [1623, null, 1999]);
});
