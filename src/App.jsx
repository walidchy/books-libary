import React, { useEffect } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AboutPage } from './pages/AboutPage';
import { ReadingListsPage } from './pages/ReadingListsPage';
import { ListDetailPage } from './pages/ListDetailPage';
import ContactPage from './pages/ContactPage';
import { useBooks } from './hooks/useBooks';
import { useDarkMode } from './hooks/useDarkMode';
import { ReadingListsProvider, useReadingLists } from './contexts/ReadingListsContext';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  return <ReadingListsProvider><Library /></ReadingListsProvider>;
}

function Library() {
  const { t, language } = useLanguage();
  const location = useLocation();
  useEffect(() => {
    const page = location.pathname.split('/')[1];
    const section = page === 'lists' ? 'myLists' : page || 'home';
    const brand = language === 'ar' ? 'المكتبة الرقمية' : 'Digital Library';
    document.title = t('header.' + section) + ' | ' + brand;
  }, [location.pathname, t, language]);
  useEffect(() => {
    if (location.pathname !== '/' || location.hash !== '#search-section') return;
    const section = document.getElementById('search-section');
    section?.scrollIntoView({ behavior: 'instant', block: 'start' });
    section?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { 
    books, 
    loading, 
    error,
    retry,
    loadingMore,
    searchTerm, 
    setSearchTerm, 
    filterAuthor, 
    setFilterAuthor,
    loadMoreBooks,
    hasMore,
    totalItems
  } = useBooks(location.pathname === '/' ? 'fiction' : null);

  const { lists, temporary, addBookToList, removeBookFromList, isBookInList } = useReadingLists();
  const favorites = lists.find(list => list.id === 'favorites')?.books ?? [];
  const toggleFavorite = book => {
    if (isBookInList('favorites', book.key)) removeBookFromList('favorites', book.key);
    else addBookToList('favorites', book);
  };

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-gray-50 dark:from-background-dark dark:via-background-dark dark:to-gray-900">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:bg-white focus:text-black focus:p-4">{language === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
        <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        <main id="main-content" tabIndex={-1} className="relative z-10">
          {temporary && <p role="alert" className="bg-amber-100 text-amber-950 py-3 px-5 text-center">
            {language === 'ar' ? 'الحفظ غير متاح. ستفقد التغييرات عند إعادة تحميل الصفحة.' : 'Storage unavailable. Changes will be lost on reload.'}
          </p>}
          <div className="animate-fade-in" key={location.pathname}>
            <Routes>
              <Route 
                path="/" 
                element={
                  <HomePage 
                    books={books}
                    loading={loading}
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filterAuthor={filterAuthor}
                    setFilterAuthor={setFilterAuthor}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                    error={error}
                    retry={retry}
                    loadingMore={loadingMore}
                    loadMoreBooks={loadMoreBooks}
                    hasMore={hasMore}
                    totalItems={totalItems}
                  />
                } 
              />
              <Route 
                path="/categories" 
                element={
                  <CategoriesPage 
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                  />
                } 
              />
              <Route 
                path="/favorites" 
                element={
                  <FavoritesPage 
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                  />
                } 
              />
              <Route 
                path="/lists" 
                element={<ReadingListsPage />} 
              />
              <Route 
                path="/lists/:listId" 
                element={<ListDetailPage />} 
              />
              <Route 
                path="/about" 
                element={<AboutPage />} 
              />
              <Route 
                path="/contact" 
                element={<ContactPage />} 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
        
        {/* Footer */}
        <footer className="relative z-10 mt-24 py-8 border-t border-gray-200 dark:border-gray-800">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} Digital Library
              </p>
              <div className="flex items-center gap-6">
                <Link to="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  {t('header.about')}
                </Link>
                <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  {t('header.contact')}
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
  );
}

export default App;
