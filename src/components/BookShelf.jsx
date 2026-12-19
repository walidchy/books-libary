const classics = [
  ['Jane Eyre', 'Charlotte Brontë', '✥'],
  ['Moby Dick', 'Herman Melville', '⚓︎'],
  ['The Odyssey', 'Homer', '☼'],
];

export function BookShelf({ onChoose }) {
  return (
    <div className="classics" dir="ltr" lang="en">
      {classics.map(([title, author, motif]) => (
        <button key={title} type="button" onClick={() => onChoose(title)}>
          <span>{title}</span>
          <span aria-hidden="true">{motif}</span>
          <small>{author}</small>
        </button>
      ))}
    </div>
  );
}
