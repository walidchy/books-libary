import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useListText } from '../hooks/useListText';
import { CreateListModal } from '../components/CreateListModal';
import { ListIcon } from '../components/ListIcon';
import { Book } from '../components/Book';
import { YearShelf } from '../components/YearShelf';

// Each list is a short shelf that holds its first books.
function ListShelf({ list }) {
  const { t } = useLanguage();
  const { renameList, deleteList } = useReadingLists();
  const { nameOf, countOf } = useListText();
  const [name, setName] = useState(null);
  function rename(e) {
    e.preventDefault();
    renameList(list.id, name);
    setName(null);
  }
  return (
    <li className="list-shelf">
      <Link to={`/lists/${list.id}`} className="list-books" aria-label={`${nameOf(list)}, ${countOf(list)}`}>
        {list.books.slice(0, 5).map(book => <Book key={book.key} book={book} size="list" />)}
        {!list.books.length && <span className="list-gap" aria-hidden="true"><i /><i /><i /></span>}
        {list.books.length > 5 && <span className="list-more">+{list.books.length - 5}</span>}
      </Link>
      <div className="list-label">
        <ListIcon list={list} />
        {name === null ? (
          <div><h2><Link to={`/lists/${list.id}`}><bdi>{nameOf(list)}</bdi></Link></h2><p>{countOf(list)}</p></div>
        ) : (
          <form className="inline-form" onSubmit={rename}>
            <input className="field" value={name} onChange={e => setName(e.target.value)} aria-label={t('lists.listName')} autoFocus required
              onKeyDown={e => { if (e.key === 'Escape') setName(null); }} />
            <button className="button">{t('common.save')}</button>
          </form>
        )}
        {!list.isDefault && name === null && (
          <div className="list-tools">
            <button type="button" className="tool" onClick={() => setName(list.name)} aria-label={`${t('lists.rename')} ${list.name}`}><PencilIcon aria-hidden="true" /></button>
            <button type="button" className="tool danger" aria-label={`${t('lists.delete')} ${list.name}`}
              onClick={() => { if (window.confirm(t('lists.confirmDelete', { name: list.name }))) deleteList(list.id); }}><TrashIcon aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </li>
  );
}

export function ReadingListsPage() {
  const { lists } = useReadingLists();
  const { t } = useLanguage();
  const [creating, setCreating] = useState(false);
  return (
    <div className="wrap page">
      <header className="page-head split">
        <div><h1>{t('lists.title')}</h1><p className="lead">{t('lists.subtitle')}</p></div>
        <button type="button" className="button large" onClick={() => setCreating(true)}><PlusIcon aria-hidden="true" />{t('lists.createNew')}</button>
      </header>
      <YearShelf />
      <ul className="lists">{lists.map(list => <ListShelf key={list.id} list={list} />)}</ul>
      {creating && <CreateListModal onClose={() => setCreating(false)} />}
    </div>
  );
}
