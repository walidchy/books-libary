// A year of reading: which books were finished in it, and whether the goal is still within reach.
export const GOAL = { usual: 12, most: 99 };

const day = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// A book keeps the day on which it was finished. Books finished before this existed have none.
export const finish = (book, now = new Date()) => ({ ...book, finishedOn: day(now) });
export const finishedIn = (books, year) => books.filter(({ finishedOn }) => finishedOn?.startsWith(`${year}-`));

// How many books ahead of an even pace the reader is. Less than zero is behind.
export function pace(done, goal, now = new Date()) {
  const start = new Date(now.getFullYear(), 0, 1);
  const passed = (now - start) / (new Date(now.getFullYear() + 1, 0, 1) - start);
  return done - Math.floor(goal * passed);
}

export const readGoal = value => {
  const goal = Math.round(Number(value));
  return goal >= 1 ? Math.min(goal, GOAL.most) : GOAL.usual;
};
