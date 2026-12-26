import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftIcon, Squares2X2Icon, ListBulletIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';
import { useBooks } from '../hooks/useBooks';
import { SUBJECTS, SubjectBook } from '../components/Subject';
import { Shelf, ShelfLoading, ShelfNotice } from '../components/Shelf';
import { CatalogMore, StarterStatus } from '../components/CatalogMore';

export function CategoriesPage() {
  const [params] = useSearchParams();
  const subject = SUBJECTS.find(({ key }) => key === params.get('subject'));
  return subject ? <Subject key={subject.key} subject={subject} /> : <Subjects />;
}

function Subjects() {
  const { t } = useLanguage();
  return (
    <div className="wrap page">
      <header className="page-head"><h1>{t('categories.title')}</h1><p className="lead">{t('categories.subtitle')}</p></header>
      <ul className="shelf subjects">
        {SUBJECTS.map(subject => (
          <li key={subject.key} className="tile">
            <Link to={`/categories?subject=${subject.key}`}>
              <span className="stand"><SubjectBook subject={subject} name={t('categories.' + subject.key)} /></span>
              <span className="label"><strong>{t('categories.' + subject.key)}</strong><span>{t(`categories.${subject.key}Desc`)}</span></span>
            </Link>
          </li>
        ))}
      </ul>
      <aside className="ask">
        <div><h2>{t('categories.cantFindBook')}</h2><p>{t('categories.cantFindBookDesc')}</p></div>
        <Link to="/#search-section" className="button large">{t('categories.search')}</Link>
      </aside>
    </div>
  );
}

function Subject({ subject }) {
  const { t } = useLanguage();
  const [view, setView] = useState('shelf');
  const { books, loading, showingStarter, error, retry, hasMore, loadMoreBooks, loadingMore, totalItems } = useBooks(subject.key);
  return (
    <div className="wrap page">
      <Link to="/categories" className="back"><ArrowLeftIcon aria-hidden="true" />{t('categories.back')}</Link>
      <header className="page-head with-book">
        <SubjectBook subject={subject} />
        <div>
          <h1>{t('categories.' + subject.key)}</h1>
          <p className="lead">{t(`categories.${subject.key}Desc`)}</p>
        </div>
        <div className="segmented" role="group">
          {[['shelf', Squares2X2Icon, 'gridView'], ['list', ListBulletIcon, 'listView']].map(([key, Icon, label]) => (
            <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}><Icon aria-hidden="true" />{t('categories.' + label)}</button>
          ))}
        </div>
      </header>
      <section className="catalog" aria-busy={loading || loadingMore}>
        {showingStarter && <StarterStatus error={error} retry={retry} />}
        {loading ? <ShelfLoading /> : <Shelf books={books} view={view} />}
        {!loading && !error && !showingStarter && <CatalogMore shown={books.length} total={totalItems} hasMore={hasMore} loading={loadingMore} onMore={loadMoreBooks} />}
        {error && !showingStarter && <ShelfNotice alert title={t(error.startIndex ? 'home.moreError' : 'home.booksError')}><button type="button" className="button" onClick={retry}>{t('common.retry')}</button></ShelfNotice>}
        {!loading && !error && !books.length && <ShelfNotice title={t('categories.noBooksFound')}><Link to="/categories" className="button">{t('categories.browseOther')}</Link></ShelfNotice>}
      </section>
    </div>
  );
}
