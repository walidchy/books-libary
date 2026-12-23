import { useLanguage } from '../contexts/LanguageContext';

const DEFAULTS = { favorites: 'favorites', 'want-to-read': 'wantToRead', 'currently-reading': 'currentlyReading', finished: 'finished' };

// Default lists are named in the visitor's language, the others as they typed them.
export function useListText() {
  const { t } = useLanguage();
  return {
    nameOf: list => (list.isDefault && DEFAULTS[list.id] ? t('lists.' + DEFAULTS[list.id]) : list.name),
    countOf: ({ books }) => (books.length === 1 ? t('lists.countOne') : books.length ? t('lists.count', { count: books.length }) : t('lists.empty')),
  };
}
