import { useState } from 'react';
import { CheckIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useListText } from '../hooks/useListText';
import { ListIcon } from './ListIcon';
import { Book } from './Book';
import { Modal } from './Modal';

export function AddToListModal({ book, onClose }) {
  const { lists, addBookToList, removeBookFromList, isBookInList, createList } = useReadingLists();
  const { t } = useLanguage();
  const { nameOf, countOf } = useListText();
  const [name, setName] = useState(null);

  function create(e) {
    e.preventDefault();
    if (!name.trim()) return;
    addBookToList(createList(name.trim()).id, book);
    setName(null);
  }
  return (
    <Modal title={t('lists.addToList')} onClose={onClose}>
      <div className="modal-book">
        <Book book={book} size="sm" />
        <div><strong><bdi>{book.title}</bdi></strong><span><bdi>{book.authors.join(', ')}</bdi></span></div>
      </div>
      <ul className="choices">
        {lists.map(list => {
          const inside = isBookInList(list.id, book.key);
          return (
            <li key={list.id}>
              <button type="button" aria-pressed={inside}
                onClick={() => (inside ? removeBookFromList(list.id, book.key) : addBookToList(list.id, book))}>
                <ListIcon list={list} />
                <span><b><bdi>{nameOf(list)}</bdi></b><small>{countOf(list)}</small></span>
                <CheckIcon aria-hidden="true" className="tick" />
              </button>
            </li>
          );
        })}
      </ul>
      {name === null ? (
        <button type="button" className="button quiet full" onClick={() => setName('')}><PlusIcon aria-hidden="true" />{t('lists.createNew')}</button>
      ) : (
        <form className="inline-form" onSubmit={create}>
          <input className="field" value={name} onChange={e => setName(e.target.value)} aria-label={t('lists.listName')} placeholder={t('lists.listNamePlaceholder')} autoFocus required />
          <button className="button" disabled={!name.trim()}>{t('lists.createAndAdd')}</button>
        </form>
      )}
    </Modal>
  );
}
