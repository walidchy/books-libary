import { MagnifyingGlassIcon, UserIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

const SUBJECTS = ['fiction', 'science', 'history', 'romance'];
const CLASSICS = ['Jane Eyre', 'Moby Dick', 'The Odyssey'];

function Field({ icon: Icon, label, clear, value, onChange }) {
  return (
    <div className="search-field">
      <Icon aria-hidden="true" />
      <input type="search" enterKeyHint="search" aria-label={label} placeholder={label} value={value} onChange={e => onChange(e.target.value)} />
      {value && <button type="button" className="tool" onClick={() => onChange('')} aria-label={clear}><XMarkIcon aria-hidden="true" /></button>}
    </div>
  );
}
export function SearchPanel({ searchTerm, setSearchTerm, filterAuthor, setFilterAuthor, onChoose }) {
  const { t } = useLanguage();
  const current = searchTerm.trim().toLowerCase();
  return (
    <div role="search" aria-label={t('home.searchCatalog')} className="search">
      <div className="search-bar">
        <Field icon={MagnifyingGlassIcon} label={t('search.searchByTitle')} clear={t('search.clearSearch')} value={searchTerm} onChange={setSearchTerm} />
        <Field icon={UserIcon} label={t('search.filterByAuthor')} clear={t('search.clearAuthorFilter')} value={filterAuthor} onChange={setFilterAuthor} />
      </div>
      <div className="search-help">
        <div className="chips" role="group" aria-label={t('search.quickFilters')}>
          {SUBJECTS.map(subject => (
            <button type="button" key={subject} className="chip" aria-pressed={current === subject} onClick={() => setSearchTerm(current === subject ? '' : subject)}>{t('search.' + subject)}</button>
          ))}
        </div>
        <p className="classics">{t('home.classics')}{' '}
          <span lang="en" dir="ltr">{CLASSICS.map(title => <button type="button" key={title} onClick={() => onChoose(title)}>{title}</button>)}</span>
        </p>
      </div>
    </div>
  );
}
