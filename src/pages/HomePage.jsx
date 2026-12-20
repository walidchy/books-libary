import React, { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { BookCard } from '../components/BookCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { BookOpenIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

import { Story } from '../components/Story';
import { BookShelf } from '../components/BookShelf';
import { Link } from 'react-router-dom';
import '../library.css';

export const HomePage = ({ 
  books, 
  loading, 
  searchTerm, 
  setSearchTerm, 
  filterAuthor, 
  setFilterAuthor,
  favorites,
  toggleFavorite,
  error,
  retry,
  loadingMore,
  loadMoreBooks,
  hasMore,
  totalItems
}) => {
  const { t } = useLanguage();
  const [sortBy, setSortBy] = useState('relevance');
  const sortedBooks = [...books].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'author':
        return (a.authors[0] || '').localeCompare(b.authors[0] || '');
      case 'year':
        return (b.firstPublishYear || 0) - (a.firstPublishYear || 0);
      default:
        return 0; // Relevance (default fetched order)
    }
  });
  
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
    <div className="min-h-screen library-home">
      <section className="container-custom">
        <div className="library-intro">
          <div>
            <p className="library-kicker">{t('home.badge')}</p>
            <h1>{t('home.title')} <em>{t('home.titleHighlight')}</em></h1>
            <p className="library-copy">{t('home.subtitle')}</p>
            <div className="flex items-center gap-6 flex-wrap">
              <button className="library-action" onClick={() => openSearch()}>{t('home.startExploring')}</button>
              <Link className="underline underline-offset-4 py-3" to="/categories">{t('header.categories')}</Link>
              {favorites.length > 0 && (
                <Link to="/lists/favorites" className="font-semibold underline underline-offset-4">
                  {t('header.favorites')} ({favorites.length})
                </Link>
              )}
            </div>
          </div>
          <Story />
        </div>
      </section>

      {/* Search Section */}
      <section id="search-section" tabIndex={-1} aria-label={t('home.searchCatalog')} className="scroll-mt-16 py-6 lg:scroll-mt-20">
        <div className="container-custom">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterAuthor={filterAuthor}
            onAuthorFilterChange={setFilterAuthor}
          />
          <BookShelf onChoose={openSearch} />
        </div>
      </section>

      {/* Books Grid Section */}
      <section className="pt-4 pb-16" aria-busy={loading || loadingMore}>
        <div className="container-custom">
          {loading ? (
            <LoadingSkeleton />
          ) : (
            <>
              {/* Results header */}
              {books.length > 0 && (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">
                      {searchTerm || filterAuthor ? t('home.searchResults') : t('home.featuredBooks')}
                    </h2>
                    <p role="status" className="text-gray-600 dark:text-gray-400 mt-1">
                      {t('home.showing')} {books.length} {books.length === 1 ? t('home.book') : t('home.books')}
                    </p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <select aria-label={t('home.sortBy')}
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    >
                      <option value="relevance">{t('home.sortBy') || 'Sort By'}</option>
                      <option value="title">{t('home.sortTitle')}</option>
                      <option value="author">{t('home.sortAuthor')}</option>
                      <option value="year">{t('home.sortYear')}</option>
                    </select>
                    <button 
                      onClick={() => openSearch()}
                      className="btn-ghost text-sm flex items-center"
                    >
                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                      {t('home.filter')}
                    </button>
                  </div>
                </div>
              )}

              {/* Books grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedBooks.map((book, index) => (
                  <div
                    key={book.key}
                    className="motion-safe:animate-fade-up"
                    style={{ animationDelay: `${(index % 4) * 55}ms` }}
                  >
                    <BookCard 
                      book={book}
                      onFavorite={toggleFavorite}
                      isFavorite={favorites.some(fav => fav.key === book.key)}
                    />
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && !error && (
                <div className="mt-12 text-center">
                  <button
                    onClick={loadMoreBooks}
                    disabled={loadingMore}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    {loadingMore ? (
                      <>
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t('home.loading')}
                      </>
                    ) : (
                      <>
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        {t('home.loadMore')}
                      </>
                    )}
                  </button>
                  {totalItems > 0 && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {t('home.showingOf').replace('{{current}}', books.length).replace('{{total}}', totalItems.toLocaleString())}
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {error && (
            <div className="mt-6 rounded-xl border border-red-300 px-4 py-5 text-center dark:border-red-900">
              <p className="mb-3 text-red-800 dark:text-red-300" role="alert">{t('home.booksError')}</p>
              <button type="button" className="btn-primary" onClick={retry}>{t('home.retry')}</button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && books.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex p-6 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
                <BookOpenIcon className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                {t('home.noBooksFound')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
                {t('home.noBooksMessage')}
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterAuthor('');
                }}
                className="btn-primary"
              >
                {t('home.clearFilters')}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
