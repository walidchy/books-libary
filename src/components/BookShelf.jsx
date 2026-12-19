import { SparklesIcon, GlobeAltIcon, SunIcon } from '@heroicons/react/24/outline';
const classics = [
  ['Jane Eyre', 'Charlotte Brontë', SparklesIcon],
  ['Moby Dick', 'Herman Melville', GlobeAltIcon],
  ['The Odyssey', 'Homer', SunIcon],
];

export function BookShelf({ onChoose }) {
  return (
    <div className="classics" dir="ltr" lang="en">
      {classics.map(([title, author, Motif]) => (
        <button key={title} type="button" onClick={() => onChoose(title)}>
          <span>{title}</span>
          <span aria-hidden="true"><Motif className="w-[1em]" /></span>
          <small>{author}</small>
        </button>
      ))}
    </div>
  );
}
