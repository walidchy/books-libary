import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Story } from '../components/Story';

export function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className="wrap page about">
      <header className="page-head">
        <h1>{t('about.title')}</h1>
        <p className="lead">{t('about.intro')}</p>
        <div className="row">
          <Link to="/#search-section" className="button large">{t('about.browse')}</Link>
          <a className="button quiet large" href="https://github.com/walidchy/books-libary" target="_blank" rel="noopener noreferrer">{t('about.source')}</a>
        </div>
      </header>
      <Story />
      <section>
        <h2>{t('about.how')}</h2>
        <dl className="facts-list">
          {['search', 'lists', 'languages'].map(key => (
            <div key={key}><dt>{t(`about.features.${key}.title`)}</dt><dd>{t(`about.features.${key}.description`)}</dd></div>
          ))}
          <div><dt>{t('about.built')}</dt><dd>{t('about.builtText')}</dd></div>
        </dl>
      </section>
    </div>
  );
}
