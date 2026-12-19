import React, { createContext, useContext, useState, useEffect } from 'react';

const ReadingListsContext = createContext();

const DEFAULT_LISTS = [
  { id: 'favorites', name: 'Favorites', icon: 'Favorites', isDefault: true, books: [] },
  { id: 'want-to-read', name: 'Want to Read', icon: 'Books', isDefault: true, books: [] },
  { id: 'currently-reading', name: 'Currently Reading', icon: 'Reading', isDefault: true, books: [] },
  { id: 'finished', name: 'Finished', icon: 'Done', isDefault: true, books: [] }
];

export const ReadingListsProvider = ({ children }) => {
  const [lists, setLists] = useState(() => {
    const saved = localStorage.getItem('readingLists');
    const stored = saved ? JSON.parse(saved) : DEFAULT_LISTS;
    // Old versions wrote card hearts independently of the reading list.
    const legacy = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!legacy.length) return stored;
    return stored.map(list => {
      if (list.id !== 'favorites') return list;
      const books = new Map([...legacy, ...list.books].map(book => [book.key, book]));
      return { ...list, books: [...books.values()] };
    });
  });

  useEffect(() => {
    localStorage.setItem('readingLists', JSON.stringify(lists));
    localStorage.removeItem('favorites');
  }, [lists]);

  const createList = (name, icon = 'Bookmark') => {
    const newList = {
      id: `custom-${Date.now()}`,
      name,
      icon,
      isDefault: false,
      books: []
    };
    setLists(prev => [...prev, newList]);
    return newList;
  };

  const deleteList = (listId) => {
    setLists(prev => prev.filter(list => list.id !== listId));
  };

  const renameList = (listId, newName) => {
    setLists(prev => prev.map(list => 
      list.id === listId ? { ...list, name: newName } : list
    ));
  };

  const addBookToList = (listId, book) => {
    setLists(prev => prev.map(list => {
      if (list.id === listId) {
        const bookExists = list.books.some(b => b.key === book.key);
        if (!bookExists) {
          return { ...list, books: [...list.books, book] };
        }
      }
      return list;
    }));
  };

  const removeBookFromList = (listId, bookKey) => {
    setLists(prev => prev.map(list => {
      if (list.id === listId) {
        return { ...list, books: list.books.filter(b => b.key !== bookKey) };
      }
      return list;
    }));
  };

  const isBookInList = (listId, bookKey) => {
    const list = lists.find(l => l.id === listId);
    return list ? list.books.some(b => b.key === bookKey) : false;
  };

  const getBookLists = (bookKey) => {
    return lists.filter(list => list.books.some(b => b.key === bookKey));
  };

  const moveBookBetweenLists = (bookKey, fromListId, toListId) => {
    const book = lists.find(l => l.id === fromListId)?.books.find(b => b.key === bookKey);
    if (book) {
      removeBookFromList(fromListId, bookKey);
      addBookToList(toListId, book);
    }
  };

  return (
    <ReadingListsContext.Provider value={{
      lists,
      createList,
      deleteList,
      renameList,
      addBookToList,
      removeBookFromList,
      isBookInList,
      getBookLists,
      moveBookBetweenLists
    }}>
      {children}
    </ReadingListsContext.Provider>
  );
};

export const useReadingLists = () => {
  const context = useContext(ReadingListsContext);
  if (!context) {
    throw new Error('useReadingLists must be used within a ReadingListsProvider');
  }
  return context;
};
