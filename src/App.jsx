import { useEffect } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { AddToListModal } from './components/AddToListModal';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { AboutPage } from './pages/AboutPage';
import { ReadingListsPage } from './pages/ReadingListsPage';
import { ListDetailPage } from './pages/ListDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useBooks } from './hooks/useBooks';
import { useDarkMode } from './hooks/useDarkMode';
import { ReadingListsProvider, useReadingLists } from './contexts/ReadingListsContext';
import { useLanguage } from './contexts/LanguageContext';

const SECTIONS = { '': 'home', lists: 'myLists' };

export default function App() {
  return <ReadingListsProvider><Library /></ReadingListsProvider>;
}

function Library() {
  const { t, language } = useLanguage();
  const { pathname, search, hash } = useLocation();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { temporary, choosing, setChoosing } = useReadingLists();
  const catalog = useBooks(pathname === '/' ? 'fiction' : null);

  useEffect(() => {
    const page = pathname.split('/')[1];
    document.title = `${t('header.' + (SECTIONS[page] ?? page))} | ${language === 'ar' ? 'المكتبة الرقمية' : 'Digital Library'}`;
  }, [pathname, t, language]);
  useEffect(() => {
    if (pathname !== '/' || hash !== '#search-section') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const section = document.getElementById('search-section');
    section?.scrollIntoView({ behavior: 'instant', block: 'start' });
    section?.querySelector('input')?.focus({ preventScroll: true });
  }, [pathname, search, hash]);

  return (
    <div className="site">
      <a href="#main-content" className="skip">{t('header.skip')}</a>
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main id="main-content" tabIndex={-1}>
        {temporary && <p role="alert" className="banner">{t('storage.unavailable')}</p>}
        <Routes>
          <Route path="/" element={<HomePage catalog={catalog} />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/favorites" element={<Navigate to="/lists/favorites" replace />} />
          <Route path="/lists" element={<ReadingListsPage />} />
          <Route path="/lists/:listId" element={<ListDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {choosing && <AddToListModal book={choosing} onClose={() => setChoosing(null)} />}
      <footer className="foot">
        <div className="wrap">
          <p>{t('footer.data')} <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a></p>
          <p><Link to="/about">{t('header.about')}</Link><Link to="/contact">{t('header.contact')}</Link><a href="https://walidchyboub.com">{t('footer.made')}</a></p>
        </div>
      </footer>
    </div>
  );
}
