const DEFAULT_LISTS = [
  { id: 'favorites', name: 'Favorites', icon: 'Favorites', isDefault: true, books: [] },
  { id: 'want-to-read', name: 'Want to Read', icon: 'Books', isDefault: true, books: [] },
  { id: 'currently-reading', name: 'Currently Reading', icon: 'Reading', isDefault: true, books: [] },
  { id: 'finished', name: 'Finished', icon: 'Done', isDefault: true, books: [] }
];

export function readLists(storage) {
  const saved = storage.getItem('readingLists');
  const lists = saved ? JSON.parse(saved) : DEFAULT_LISTS;
  const legacy = JSON.parse(storage.getItem('favorites') || '[]');
  const validBook = book => Boolean(book?.key && typeof book.title === 'string' && Array.isArray(book.authors));
  if (!Array.isArray(lists) || !Array.isArray(legacy) || !legacy.every(validBook) ||
      !lists.every(list => list?.id && Array.isArray(list.books) && list.books.every(validBook)) ||
      !lists.some(list => list.id === 'favorites')) {
    throw new TypeError('Invalid library records');
  }
  if (!legacy.length) return lists;
  return lists.map(list => {
    if (list.id !== 'favorites') return list;
    const books = new Map([...legacy, ...list.books].map(book => [book.key, book]));
    return { ...list, books: [...books.values()] };
  });
}

export function loadLibrary() {
  try { return { initial: readLists(window.localStorage), writable: true }; }
  catch { return { initial: DEFAULT_LISTS, writable: false }; }
}
