import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { readPage, searchParams, starterBooks } from '../utils/catalog';

export function useBooks(category = 'fiction') {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAuthor, setFilterAuthor] = useState('');
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null);
  const [morePending, setMorePending] = useState(null);
  const request = useRef(null);
  const term = searchTerm.trim();
  const author = filterAuthor.trim();
  const query = useMemo(() => ({ subject: category, term, author }), [category, term, author]);
  const local = useMemo(() => starterBooks(query), [query]);

  const fetchPage = useCallback(async (startIndex = 0) => {
    request.current?.abort();
    request.current = new AbortController();
    const { signal } = request.current;
    setFailure(null);
    setMorePending(startIndex ? query : null);
    try {
      const { data } = await axios.get('https://openlibrary.org/search.json', {
        signal,
        timeout: 15000,
        params: searchParams(query, startIndex),
      });
      if (signal.aborted) return;
      const page = readPage(data, startIndex);
      setResult(previous => {
        const earlier = startIndex && previous?.query === query ? previous.books : [];
        const all = [...earlier, ...page.books];
        const books = [...new Map(all.map(book => [book.key, book])).values()];
        return { ...page, query, books };
      });
    } catch {
      if (!signal.aborted) setFailure({ query, startIndex });
    } finally {
      if (!signal.aborted) setMorePending(null);
    }
  }, [query]);

  useEffect(() => {
    if (!category) return;
    const timer = setTimeout(() => fetchPage(), term || author ? 400 : 0);
    return () => {
      clearTimeout(timer);
      request.current?.abort();
    };
  }, [category, term, author, fetchPage]);

  // Show matching starter books immediately. A successful empty response is
  // authoritative, and a failed next page must leave the earlier pages intact.
  const live = result?.query === query ? result : null;
  const error = failure?.query === query ? failure : null;
  const showingStarter = !live && local.length > 0;
  const loadingMore = morePending === query;
  return {
    books: live?.books ?? local,
    loading: Boolean(category && !live && !showingStarter && !error),
    loadingMore,
    showingStarter,
    error,
    retry: () => fetchPage(error?.startIndex),
    searchTerm,
    setSearchTerm,
    filterAuthor,
    setFilterAuthor,
    loadMoreBooks: () => {
      if (live?.hasMore && !loadingMore) fetchPage(live.next);
    },
    hasMore: live?.hasMore ?? false,
    totalItems: live?.total ?? local.length,
  };
}
