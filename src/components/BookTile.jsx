import { useState } from 'react';
import { HeartIcon, FolderPlusIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid, StarIcon } from '@heroicons/react/24/solid';
import { useLanguage } from '../contexts/LanguageContext';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { AddToListModal } from './AddToListModal';
import { Book } from './Book';

// One place on the shelf: the book, and under it a label with what is known about it.
export function BookTile({ book, onRemove }) {
  const { t, language } = useLanguage();
  const { isBookInList, addBookToList, removeBookFromList } = useReadingLists();
  const [choosing, setChoosing] = useState(false);
  const liked = isBookInList('favorites', book.key);
  const number = new Intl.NumberFormat(language === 'ar' ? 'ar-MA' : 'en');
  const facts = [book.firstPublishYear, book.pageCount && `${number.format(book.pageCount)} ${t('book.pages')}`].filter(Boolean);
  return (
    <article className="tile">
      <div className="stand"><Book book={book} /></div>
      <div className="label">
        <h3 dir="auto">
          {book.infoLink ? <a href={book.infoLink} target="_blank" rel="noopener noreferrer" title={t('book.viewDetails')}>{book.title}</a> : book.title}
        </h3>
        <p className="by" dir="auto">{book.authors.length ? book.authors.slice(0, 2).join(', ') : t('book.unknownAuthor')}</p>
        <p className="facts">
          {book.averageRating > 0 && (
            <span className="rating" role="img" aria-label={t('book.rating', { rating: book.averageRating.toFixed(1), count: book.ratingsCount || 0 })}>
              <StarIcon aria-hidden="true" />{book.averageRating.toFixed(1)}
            </span>
          )}
          {facts.map(fact => <span key={fact}>{fact}</span>)}
        </p>
        <div className="tools">
          {onRemove ? (
            <button type="button" className="tool wide" onClick={onRemove} aria-label={`${t('lists.removeFromList')} ${book.title}`}>
              <XMarkIcon aria-hidden="true" />{t('lists.removeFromList')}
            </button>
          ) : <>
            <button type="button" className="tool heart" aria-pressed={liked}
              onClick={() => (liked ? removeBookFromList : addBookToList)('favorites', liked ? book.key : book)}
              aria-label={`${t(liked ? 'book.removeFromFavorites' : 'book.addToFavorites')} ${book.title}`}>
              {liked ? <HeartSolid aria-hidden="true" /> : <HeartIcon aria-hidden="true" />}
            </button>
            <button type="button" className="tool" aria-haspopup="dialog" onClick={() => setChoosing(true)}
              aria-label={`${t('lists.addToList')} ${book.title}`}>
              <FolderPlusIcon aria-hidden="true" />
            </button>
          </>}
        </div>
      </div>
      {choosing && <AddToListModal book={book} onClose={() => setChoosing(false)} />}
    </article>
  );
}
