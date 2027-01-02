import { loadLibrary } from './listStorage';
import { finish } from '../utils/year';
import React, { createContext, useContext, useState, useEffect } from 'react';

const ReadingListsContext = createContext();

export const ReadingListsProvider = ({ children }) => {
  const [{ initial, writable }] = useState(loadLibrary);
  const [lists, setLists] = useState(initial);
  const [temporary, setTemporary] = useState(!writable);
  // The book whose lists are being chosen. Kept here because its tile may leave the shelf meanwhile.
  const [choosing, setChoosing] = useState(null);
  useEffect(() => {
    if (!writable) return;
    try {
      localStorage.setItem('readingLists', JSON.stringify(lists));
      localStorage.removeItem('favorites');
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }, [lists, writable]);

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
    setLists(prev => prev.filter(list => list.isDefault || list.id !== listId));
  };

  const renameList = (listId, newName) => {
    setLists(prev => prev.map(list => 
      list.id === listId && !list.isDefault && newName.trim() ? { ...list, name: newName.trim() } : list
    ));
  };

  const addBookToList = (listId, book) => {
    setLists(prev => prev.map(list => {
      if (list.id === listId) {
        const bookExists = list.books.some(b => b.key === book.key);
        if (!bookExists) {
          return { ...list, books: [...list.books, listId === 'finished' ? finish(book) : book] };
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
    if (book && fromListId !== toListId && lists.some(list => list.id === toListId)) {
      removeBookFromList(fromListId, bookKey);
      addBookToList(toListId, book);
    }
  };

  return (
    <ReadingListsContext.Provider value={{
      lists, temporary,
      choosing, setChoosing,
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
