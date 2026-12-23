import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

// The browser's own dialog keeps focus inside, closes on Escape and gives focus back.
export function Modal({ title, onClose, children }) {
  const { t } = useLanguage();
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node.open) node.showModal();
    return () => node.close();
  }, []);
  return createPortal(
    <dialog ref={dialog} className="modal" aria-label={title}
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === dialog.current) onClose(); }}>
      <div className="modal-body">
        <header>
          <h2>{title}</h2>
          <button type="button" className="tool" onClick={onClose} aria-label={t('common.close')}><XMarkIcon aria-hidden="true" /></button>
        </header>
        {children}
      </div>
    </dialog>, document.body);
}
