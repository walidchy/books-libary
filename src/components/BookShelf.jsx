import { BookmarkIcon } from '@heroicons/react/24/outline';

const classics = ['Jane Eyre', 'Moby Dick', 'The Odyssey'];

export function BookShelf({ onChoose }) {
  return (
    <div className="classics" lang="en" dir="ltr">
      {classics.map(title => (
        <button type="button" key={title} onClick={() => onChoose(title)}>
          <BookmarkIcon aria-hidden="true" className="h-4 w-4" />{title}
        </button>
      ))}
    </div>
  );
}
