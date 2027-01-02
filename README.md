# Books Library

Browse [the live library](https://books-libary-two.vercel.app/) or run your own copy. Search Open Library, filter by author, and organize books into favorites and reading lists. The interface supports English and Arabic.

![Library home and search controls](docs/screenshots/shelf.webp)

Use **Search books** to focus the title field. Try **Jane Austen** in the author field and **Emma** in the title field. The catalog searches both together. Selecting a classic shortcut resets the author filter.

Books stand on shelves and turn to show their pages when you point at them. A book without a cover in Open Library gets a cloth binding with its title. The illustrated book on the home page is an inline SVG.

## Build a reading list

Select Science, save three titles with the heart controls and open **My Lists → Favorites**. Reload the page to check persistence, then switch to Arabic to compare reading direction.

Books added to **Finished** also take their place on the shelf of the year, which counts them against a goal you choose.

![Science results loaded from Open Library](docs/screenshots/catalog.webp)

## Start locally

Use Node.js 22 or 24, npm and Git. No API key or database is required.

```sh
git clone https://github.com/walidchy/books-libary.git
cd books-libary
npm ci
npm run dev
```

Open the address printed by Vite, normally http://localhost:3000. Search for a title, save a book and refresh to check that it stays in your list. Try the [science category](http://localhost:3000/categories?subject=science) to test a direct link.

## Data and services

- The first shelf comes from a bundled selection of 75 works from [Open Library subjects](https://openlibrary.org/dev/docs/api/subjects) and the three classic shortcuts. It remains searchable by title, subject and author while [live search](https://openlibrary.org/dev/docs/api/search) is unavailable. The shelf indicates when it is showing local matches.
- A successful response replaces the selection, including when there are no matches. Retry keeps earlier pages in place. Covers load separately and use the cloth binding on failure. Favorites, lists and preferences belong to the current browser.
- The contact form sends the entered name, email address and message to FormSubmit. Before publishing a fork, change the recipient in `src/pages/ContactPage.jsx` and activate the new address.
- Fonts (Fraunces, Figtree and Noto for Arabic) ship with the app, so no request goes to a font service.

## Check saved books

If storage is disabled, full or unreadable, the library warns you that changes may only last until reload. Keep the original browser data when troubleshooting a failed restore.


The heart button and the Favorites list share one collection in `readingLists`. Older standalone favorites are merged by Open Library key on first load. To verify the migration, reload after saving a title, remove it from Favorites and reload again. The removed title should stay absent.

[Favorites after reload](https://walidchyboub.com/projects/books-library/#screen/4)

## Change and verify

Routes are in `src/App.jsx`. Page components live in `src/pages/`, catalog fetching in `src/hooks/useBooks.js`, and both language dictionaries in `src/translations/`. The tests check that the dictionaries match.

Colours, type and components are in `src/index.css`. The palette is a set of CSS variables, once for light and once for dark. `src/components/Book.jsx` draws a single book, `Shelf.jsx` a row of them.

```sh
npm run lint
npm test
npm run build
npm run preview
```

Deploy `dist/` to a static host. Vercel uses the included `vercel.json`. Other hosts need a fallback to `index.html` for React Router deep links.
