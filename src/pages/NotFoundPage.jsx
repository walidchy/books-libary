import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// Unknown routes land here instead of being silently redirected home, so a broken
// or mistyped link reads as a real "not found" with a way back to the catalog.
export function NotFoundPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = `${t('notFound.code')} · ${language === 'ar' ? 'المكتبة الرقمية' : 'Digital Library'}`;
  }, [t, language]);

  return (
    <div className="page notfound">
      <div className="wrap stack">
        <svg className="notfound-mark" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M27 44Q18 38 12 40V19Q20 17 27 23Q34 17 42 19V40Q34 38 27 44V23"
            fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
          <path className="spark" d="M49 5Q50 16 61 17Q50 18 49 29Q48 18 37 17Q48 16 49 5" />
          <path className="spark" d="M9 49Q30 59 55 33" fill="none" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p className="notfound-code" aria-hidden="true">{t('notFound.code')}</p>
        <h1>{t('notFound.title')}</h1>
        <p className="lead">{t('notFound.message')}</p>
        <div className="row">
          <Link className="button large" to="/">{t('notFound.home')}</Link>
          <Link className="button large quiet" to="/#search-section">{t('notFound.search')}</Link>
        </div>
      </div>
    </div>
  );
}
