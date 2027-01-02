import { useEffect, useState } from 'react';
import { readGoal } from '../utils/year';

const stored = () => { try { return localStorage.getItem('readingGoal'); } catch { return null; } };

export function useReadingGoal() {
  const [goal, setGoal] = useState(() => readGoal(stored()));
  useEffect(() => {
    try { localStorage.setItem('readingGoal', goal); } catch { /* Session only. */ }
  }, [goal]);
  return [goal, value => setGoal(readGoal(value))];
}
