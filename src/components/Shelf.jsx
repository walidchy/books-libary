import { useLanguage } from '../contexts/LanguageContext';
import { BookTile } from './BookTile';

// Books in rows on a wooden shelf, or as a plain list for quick scanning.
export function Shelf({ books, view = 'shelf', onRemove }) {
  return (
    <div className={view === 'list' ? 'ledger' : 'shelf'}>
      {books.map(book => <BookTile key={book.key} book={book} onRemove={onRemove && (() => onRemove(book.key))} />)}
    </div>
  );
}

const HEIGHTS = [186, 204, 172, 196, 210, 180, 200, 190, 176, 206, 184, 198];
export function ShelfLoading() {
  const { t } = useLanguage();
  return (
    <div className="shelf" role="status" aria-label={t('common.loading')}>
      {HEIGHTS.map((height, i) => (
        <div className="tile ghost" key={i} aria-hidden="true">
          <div className="stand"><span style={{ height }} /></div>
          <div className="label"><i /><i /></div>
        </div>
      ))}
    </div>
  );
}

export function ShelfNotice({ title, text, children, alert }) {
  return (
    <div className="notice" role={alert ? 'alert' : undefined}>
      <span className="notice-shelf" aria-hidden="true"><i /><i /><i /></span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {children && <div className="row">{children}</div>}
    </div>
  );
}
