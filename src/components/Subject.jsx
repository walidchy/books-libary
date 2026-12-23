// The six subjects as cloth-bound books, each with a stamp of its own.
export const SUBJECTS = [
  { key: 'fiction', cloth: '#7a3140' }, { key: 'science', cloth: '#1f4f78' }, { key: 'history', cloth: '#7d5518' },
  { key: 'technology', cloth: '#33433c' }, { key: 'romance', cloth: '#94463a' }, { key: 'education', cloth: '#17594a' },
];
const STAMPS = {
  fiction: <path d="M32 13c9 6 14 14 14 22 0 7-5 12-11 12v7h-6v-7c-6 0-11-5-11-12 0-8 5-16 14-22Zm0 11v18m0-6 6-6m-6 1-6-6" />,
  science: <><circle cx="32" cy="32" r="3.5" /><ellipse cx="32" cy="32" rx="21" ry="8" /><ellipse cx="32" cy="32" rx="21" ry="8" transform="rotate(60 32 32)" /><ellipse cx="32" cy="32" rx="21" ry="8" transform="rotate(120 32 32)" /></>,
  history: <path d="M12 26 32 13l20 13H12Zm5 4v16m10-16v16m10-16v16m10-16v16M12 51h40" />,
  technology: <><rect x="20" y="20" width="24" height="24" rx="3" /><rect x="27" y="27" width="10" height="10" rx="1" /><path d="M26 20v-7m6 7v-7m6 7v-7M26 51v-7m6 7v-7m6 7v-7M20 26h-7m7 6h-7m7 6h-7m38-12h-7m7 6h-7m7 6h-7" /></>,
  romance: <path d="M32 50C18 40 13 33 13 26a10 10 0 0 1 19-4 10 10 0 0 1 19 4c0 7-5 14-19 24Zm0-28v20" />,
  education: <path d="M10 27 32 17l22 10-22 10-22-10Zm9 5v11c7 6 19 6 26 0V32m9-5v14" />,
};
export function SubjectBook({ subject, name }) {
  return (
    <span className="book book-subject" style={{ '--cloth': subject.cloth }}>
      <span className="volume"><span className="cloth stamped">
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{STAMPS[subject.key]}</svg>
        {name && <span className="cloth-title">{name}</span>}
      </span></span>
    </span>
  );
}
