import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { SearchPanel } from '../components/SearchPanel';
import { Shelf, ShelfLoading, ShelfNotice } from '../components/Shelf';
import { CatalogMore, StarterStatus } from '../components/CatalogMore';
import { Story } from '../components/Story';

const ORDER = {
  title: (a, b) => a.title.localeCompare(b.title),
  author: (a, b) => (a.authors[0] || '').localeCompare(b.authors[0] || ''),
  year: (a, b) => (b.firstPublishYear || 0) - (a.firstPublishYear || 0),
};

export function HomePage({ catalog }) {
  const { t } = useLanguage();
  const { lists } = useReadingLists();
  const [sortBy, setSortBy] = useState('relevance');
  const { books, loading, showingStarter, error, retry, searchTerm, setSearchTerm, filterAuthor, setFilterAuthor, loadingMore, loadMoreBooks, hasMore, totalItems } = catalog;
  const sorted = useMemo(() => (ORDER[sortBy] ? [...books].sort(ORDER[sortBy]) : books), [books, sortBy]);
  const favorites = lists.find(list => list.id === 'favorites')?.books ?? [];

  function openSearch(title) {
    if (title) {
      setSearchTerm(title);
      setFilterAuthor('');
    }
    const panel = document.getElementById('search-section');
    panel.scrollIntoView({ block: 'start' });
    panel.querySelector('input')?.focus({ preventScroll: true });
  }
  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="kicker">{t('home.badge')}</p>
          <h1>{t('home.title')} <em>{t('home.titleHighlight')}</em></h1>
          <p className="lead">{t('home.subtitle')}</p>
          <div className="row">
            <button type="button" className="button large" onClick={() => openSearch()}>{t('home.startExploring')}</button>
            <Link className="button quiet large" to="/categories">{t('home.browse')}</Link>
            {favorites.length > 0 && <Link className="text-link" to="/lists/favorites">{t('header.favorites')} ({favorites.length})</Link>}
          </div>
        </div>
        <Story />
      </section>
      <section id="search-section" tabIndex={-1} aria-label={t('home.searchCatalog')} className="wrap">
        <SearchPanel {...{ searchTerm, setSearchTerm, filterAuthor, setFilterAuthor }} onChoose={openSearch} />
      </section>
      <section className="wrap catalog" aria-busy={loading || loadingMore}>
        {(loading || books.length > 0) && (
          <div className="section-head">
            <h2>{t(searchTerm || filterAuthor ? 'home.searchResults' : 'home.featuredBooks')}</h2>
            <label className="sort">{t('home.sortBy')}
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="relevance">{t('home.sortRelevance')}</option>
                <option value="title">{t('home.sortTitle')}</option>
                <option value="author">{t('home.sortAuthor')}</option>
                <option value="year">{t('home.sortYear')}</option>
              </select>
            </label>
          </div>
        )}
        {showingStarter && <StarterStatus error={error} retry={retry} />}
        {loading ? <ShelfLoading /> : <Shelf books={sorted} />}
        {!loading && !error && !showingStarter && <CatalogMore shown={books.length} total={totalItems} hasMore={hasMore} loading={loadingMore} onMore={loadMoreBooks} />}
        {error && !showingStarter && <ShelfNotice alert title={t(error.startIndex ? 'home.moreError' : 'home.booksError')}><button type="button" className="button" onClick={retry}>{t('common.retry')}</button></ShelfNotice>}
        {!loading && !error && !books.length && (
          <ShelfNotice title={t('home.noBooksFound')} text={t('home.noBooksMessage')}>
            <button type="button" className="button" onClick={() => { setSearchTerm(''); setFilterAuthor(''); }}>{t('home.clearFilters')}</button>
          </ShelfNotice>
        )}
      </section>
    </>
  );
}
