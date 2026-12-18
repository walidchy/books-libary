import React, { useState, useEffect } from 'react';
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
import { ReadingListsProvider } from './contexts/ReadingListsContext';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const { t } = useLanguage();
  const location = useLocation();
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
  } = useBooks();

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (book) => {
    setFavorites(prev => {
      const isCurrentlyFavorite = prev.some(fav => fav.key === book.key);
      if (isCurrentlyFavorite) {
        return prev.filter(fav => fav.key !== book.key);
      } else {
        return [...prev, book];
      }
    });
  };

  return (
    <ReadingListsProvider>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-gray-50 dark:from-background-dark dark:via-background-dark dark:to-gray-900">
        {/* Background decoration */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 dark:bg-primary-900/20 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 dark:bg-accent-900/20 rounded-full blur-3xl opacity-30"></div>
        </div>
        
        <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        <main className="relative z-10">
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
    </ReadingListsProvider>
  );
}

export default App;
