import { starter } from '../data/starter.js';

// Fetch just the work metadata used by the shelf and by saved lists.
const fields = 'key,title,author_name,cover_i,first_publish_year,number_of_pages_median,ratings_average,ratings_count';

export function searchParams({ subject, term, author }, offset = 0) {
  const params = term || author ? { q: term || undefined, author: author || undefined } : { subject };
  return { ...params, limit: 20, offset: offset || undefined, fields };
}

function withLinks({ cover, ...book }) {
  return {
    ...book,
    coverUrl: cover ? `https://covers.openlibrary.org/b/id/${cover}-M.jpg?default=false` : '',
    infoLink: `https://openlibrary.org/works/${book.key}`,
  };
}

const localBooks = starter.map(withLinks);
const checkedYears = new Map(starter.map(book => [book.key, book.firstPublishYear]));
const fold = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function starterBooks({ subject, term, author }) {
  if (!subject) return [];
  if (!term && !author) return localBooks.filter(book => book.subjects.includes(subject));
  const words = fold(term).split(/\s+/);
  const by = fold(author);
  return localBooks.filter(book => {
    const authors = fold(book.authors.join(' '));
    const text = [fold(book.title), authors, ...book.subjects].join(' ');
    return authors.includes(by) && words.every(word => text.includes(word));
  });
}

export function readPage(data, offset = 0) {
  if (!Array.isArray(data?.docs)) throw new Error('Invalid catalog response');
  const books = data.docs
    .filter(doc => /^\/works\/OL\d+W$/.test(doc?.key))
    .map(doc => ({ doc, key: doc.key.slice(7) }))
    .map(({ doc, key }) => withLinks({
      key,
      title: doc.title || 'Untitled',
      authors: Array.isArray(doc.author_name) ? doc.author_name : [],
      cover: doc.cover_i,
      firstPublishYear: checkedYears.has(key) ? checkedYears.get(key) : doc.first_publish_year || null,
      pageCount: doc.number_of_pages_median || null,
      averageRating: Number(doc.ratings_average) || null,
      ratingsCount: doc.ratings_count || 0,
    }));
  const next = offset + data.docs.length;
  const total = data.numFound ?? data.num_found ?? next;
  if (!books.length && (data.docs.length || (!offset && total))) throw new Error('Missing work records');
  return { books, next, total, hasMore: books.length > 0 && next < total };
}
