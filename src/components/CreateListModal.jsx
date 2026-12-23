import { useState } from 'react';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ListIcon, iconNames } from './ListIcon';
import { Modal } from './Modal';

export function CreateListModal({ onClose }) {
  const { createList } = useReadingLists();
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('Bookmark');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    createList(name.trim(), icon);
    onClose();
  }
  return (
    <Modal title={t('lists.createNew')} onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        <label className="labelled">{t('lists.listName')}
          <input className="field" value={name} onChange={e => setName(e.target.value)} placeholder={t('lists.listNamePlaceholder')} autoFocus required />
        </label>
        <fieldset className="icons">
          <legend>{t('lists.chooseIcon')}</legend>
          {iconNames.map(option => (
            <button key={option} type="button" aria-label={option} aria-pressed={icon === option} onClick={() => setIcon(option)}><ListIcon name={option} /></button>
          ))}
        </fieldset>
        <div className="row end">
          <button type="button" className="button quiet" onClick={onClose}>{t('common.cancel')}</button>
          <button className="button" disabled={!name.trim()}>{t('lists.create')}</button>
        </div>
      </form>
    </Modal>
  );
}
