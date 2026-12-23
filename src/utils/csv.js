// One row per book. Quotes keep commas and line breaks inside their column, and
// the mark at the start lets spreadsheets read Arabic titles.
export function toCsv(books) {
  const cell = value => {
    const text = String(value ?? '');
    return `"${(/^[=+\-@\t\r]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`;
  };
  const rows = books.map(book => [book.title, book.authors.join(', '), book.firstPublishYear, book.infoLink].map(cell).join(','));
  return '\ufeff' + ['Title,Authors,First published,Link', ...rows].join('\r\n');
}
