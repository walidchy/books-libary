import {
  HeartIcon, BookOpenIcon, BookmarkIcon, CheckCircleIcon, AcademicCapIcon,
  StarIcon, LightBulbIcon, PaintBrushIcon, GlobeAltIcon, SunIcon, MoonIcon,
  MusicalNoteIcon, FilmIcon, FireIcon, BeakerIcon, QueueListIcon,
} from '@heroicons/react/24/outline';

const icons = {
  Books: QueueListIcon, Reading: BookOpenIcon, Bookmark: BookmarkIcon, Done: CheckCircleIcon,
  Favorites: HeartIcon, Study: AcademicCapIcon, Star: StarIcon, Ideas: LightBulbIcon,
  Art: PaintBrushIcon, World: GlobeAltIcon, Day: SunIcon, Night: MoonIcon,
  Music: MusicalNoteIcon, Movies: FilmIcon, Fire: FireIcon, Science: BeakerIcon,
};
export const iconNames = Object.keys(icons);
const defaults = { favorites: 'Favorites', 'want-to-read': 'Books', 'currently-reading': 'Reading', finished: 'Done' };

export function ListIcon({ list, name }) {
  const Icon = icons[name || defaults[list?.id] || list?.icon] || BookmarkIcon;
  return <Icon aria-hidden="true" className="inline-block h-[1em] w-[1em]" />;
}
