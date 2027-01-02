import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useReadingGoal } from '../hooks/useReadingGoal';
import { finishedIn, GOAL, pace } from '../utils/year';
import { Book } from './Book';

// One place for each book of the year's goal. A finished book takes the next free place.
export function YearShelf() {
  const { lists } = useReadingLists();
  const { t } = useLanguage();
  const [goal, setGoal] = useReadingGoal();
  const now = new Date();
  const year = now.getFullYear();
  const books = finishedIn(lists.find(({ id }) => id === 'finished')?.books ?? [], year);
  const ahead = pace(books.length, goal, now);
  const mood = books.length >= goal ? 'reached' : !books.length ? 'start' : ahead > 0 ? 'ahead' : ahead < 0 ? 'behind' : 'even';

  return (
    <section className="year" aria-labelledby="year-title">
      <div className="year-head">
        <div>
          <h2 id="year-title">{t('year.title', { year })}</h2>
          <p role="status"><strong>{t('year.count', { done: books.length, goal })}</strong> {t('year.' + mood, { count: Math.abs(ahead) })}</p>
        </div>
        <div className="goal" role="group" aria-label={t('year.goal')}>
          <span>{t('year.goal')}</span>
          <button type="button" className="tool" disabled={goal <= 1} onClick={() => setGoal(goal - 1)} aria-label={t('year.less')}><MinusIcon aria-hidden="true" /></button>
          <b>{goal}</b>
          <button type="button" className="tool" disabled={goal >= GOAL.most} onClick={() => setGoal(goal + 1)} aria-label={t('year.more')}><PlusIcon aria-hidden="true" /></button>
        </div>
      </div>
      <div className="year-shelf">
        {books.map(book => <Book key={book.key} book={book} size="sm" />)}
        {Array.from({ length: Math.max(0, goal - books.length) }, (_, place) => <i key={place} aria-hidden="true" />)}
      </div>
    </section>
  );
}
