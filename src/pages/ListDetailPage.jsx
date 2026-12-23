import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useListText } from '../hooks/useListText';
import { toCsv } from '../utils/csv';
import { ListIcon } from '../components/ListIcon';
import { Shelf, ShelfNotice } from '../components/Shelf';

export function ListDetailPage() {
  const { listId } = useParams();
  const { lists, removeBookFromList } = useReadingLists();
  const { t } = useLanguage();
  const { nameOf, countOf } = useListText();
  const list = lists.find(l => l.id === listId);

  function download() {
    const url = URL.createObjectURL(new Blob([toCsv(list.books)], { type: 'text/csv' }));
    Object.assign(document.createElement('a'), { href: url, download: `${nameOf(list)}.csv` }).click();
    URL.revokeObjectURL(url);
  }
  if (!list) {
    return <div className="wrap page"><ShelfNotice title={t('lists.listNotFound')}><Link to="/lists" className="button">{t('lists.back')}</Link></ShelfNotice></div>;
  }
  return (
    <div className="wrap page">
      <Link to="/lists" className="back"><ArrowLeftIcon aria-hidden="true" />{t('lists.back')}</Link>
      <header className="page-head split">
        <div className="titled"><ListIcon list={list} /><div><h1><bdi>{nameOf(list)}</bdi></h1><p className="lead">{countOf(list)}</p></div></div>
        {list.books.length > 0 && <button type="button" className="button quiet" onClick={download}><ArrowDownTrayIcon aria-hidden="true" />{t('lists.download')}</button>}
      </header>
      {list.books.length ? <Shelf books={list.books} onRemove={key => removeBookFromList(listId, key)} /> : (
        <ShelfNotice title={t('lists.emptyList')} text={t('lists.emptyListMessage')}><Link to="/#search-section" className="button">{t('lists.browseBooks')}</Link></ShelfNotice>
      )}
    </div>
  );
}
