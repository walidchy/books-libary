import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';

const pageSize = 40;
const fields = 'key,title,author_name,cover_i,first_publish_year,subject,first_sentence,number_of_pages_median,ratings_average,ratings_count,publisher,isbn';

export function useBooks(category = 'fiction') {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAuthor, setFilterAuthor] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [totalItems, setTotalItems] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const request = useRef(null);

  const fetchPage = useCallback(async (query, startIndex = 0) => {
    request.current?.abort();
    request.current = new AbortController();
    const { signal } = request.current;
    setError(null);
    setLoading(startIndex === 0);
    setLoadingMore(startIndex > 0);

    try {
      const { data } = await axios.get('https://openlibrary.org/search.json', {
        signal,
        timeout: 12000,
        params: { q: query, offset: startIndex, limit: pageSize, fields },
      });
      if (signal.aborted) return;

      const results = data.docs.filter(doc => doc?.key?.startsWith('/works/')).map((doc) => ({
        key: doc.key.replace('/works/', ''),
        title: doc.title || 'Untitled',
        authors: doc.author_name?.length ? doc.author_name : ['Unknown Author'],
        coverUrl: doc.cover_i
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg?default=false`
          : `${import.meta.env.BASE_URL}placeholder-book.png`,
        firstPublishYear: doc.first_publish_year || null,
        subjects: doc.subject?.slice(0, 5) || [],
        description: doc.first_sentence?.[0] || '',
        pageCount: doc.number_of_pages_median || null,
        averageRating: doc.ratings_average || null,
        ratingsCount: doc.ratings_count || 0,
        publisher: doc.publisher?.[0] || '',
        isbn: doc.isbn?.[0] || '',
        infoLink: `https://openlibrary.org${doc.key}`,
      }));

      const count = data.numFound ?? data.num_found ?? 0;
      const nextOffset = startIndex + data.docs.length;
      setBooks((previous) => {
        const combined = startIndex ? [...previous, ...results] : results;
        return [...new Map(combined.map((book) => [book.key, book])).values()];
      });
      setTotalItems(count);
      setOffset(nextOffset);
      setHasMore(results.length > 0 && nextOffset < count);
    } catch {
      if (!signal.aborted) {
        if (startIndex === 0) {
          setBooks([]);
          setTotalItems(0);
          setHasMore(false);
        }
        setError({ startIndex });
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  }, []);

  const term = searchTerm.trim();
  const author = filterAuthor.trim();
  const query = !category ? '' : [term, author ? 'author:"' + author.replaceAll('"', '') + '"' : '']
    .filter(Boolean).join(' AND ') || 'subject:' + category;
  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => {
      setActiveQuery(query);
      fetchPage(query);
    }, term || author ? 300 : 0);
    return () => {
      clearTimeout(timer);
      request.current?.abort();
    };
  }, [query, term, author, fetchPage]);

  const searching = loading || activeQuery !== query;
  return {
    books,
    loading: searching,
    loadingMore,
    error: searching ? null : error,
    retry: () => fetchPage(query, error?.startIndex),
    searchTerm,
    setSearchTerm,
    filterAuthor,
    setFilterAuthor,
    loadMoreBooks: () => {
      if (!searching && !loadingMore && hasMore) fetchPage(query, offset);
    },
    hasMore,
    totalItems,
  };
}
