import { useLanguage } from '../contexts/LanguageContext';

// The end of a shelf: how much is shown, and a way to ask for more.
export function CatalogMore({ shown, total, hasMore, loading, onMore }) {
  const { t, language } = useLanguage();
  const number = new Intl.NumberFormat(language === 'ar' ? 'ar-MA' : 'en');
  if (!shown) return null;
  return (
    <div className="more">
      {hasMore && <button type="button" className="button" onClick={onMore} disabled={loading}>{t(loading ? 'common.loading' : 'home.loadMore')}</button>}
      <p role="status">{t('home.showingOf', { current: number.format(shown), total: number.format(Math.max(total, shown)) })}</p>
    </div>
  );
}

export function StarterStatus({ error, retry }) {
  const { t } = useLanguage();
  return (
    <div className="starter-status">
      <p role="status">{t(error ? 'home.starterOnly' : 'home.starterUpdating')}</p>
      {error && <button type="button" className="text-link" onClick={retry}>{t('common.retry')}</button>}
    </div>
  );
}
