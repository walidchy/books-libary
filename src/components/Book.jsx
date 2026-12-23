import { useState } from 'react';

// Cloth colours for books without a cover in Open Library, one per book.
const CLOTHS = ['#1d5a4b', '#7a3b2a', '#2b4a6b', '#6a4a7a', '#8a6420', '#3d4a3a', '#8c3a4e'];
export const clothOf = key => CLOTHS[[...String(key)].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 7) % CLOTHS.length];

const SIZES = { md: 'book', sm: 'book book-sm', list: 'book book-list' };

// A book standing on its shelf. It turns to show its pages when pointed at.
export function Book({ book, size = 'md' }) {
  const [state, setState] = useState(book.coverUrl ? 'loading' : 'cloth');
  return (
    <span className={SIZES[size]} data-state={state} style={{ '--cloth': clothOf(book.key) }}>
      <span className="volume">
        {state === 'cloth' ? (
          <span className="cloth" aria-hidden="true" dir="auto">
            <span className="cloth-title">{book.title}</span>
            {book.authors?.[0] && <span className="cloth-author">{book.authors[0]}</span>}
          </span>
        ) : (
          <img src={book.coverUrl} alt="" loading="lazy" decoding="async"
            onLoad={() => setState('ready')} onError={() => setState('cloth')} />
        )}
      </span>
    </span>
  );
}
