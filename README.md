# Digital Library

A modern, responsive digital library application built with React and Vite. Browse thousands of books, create reading lists, and manage your favorites with a beautiful, multilingual interface.

## Features

- 📚 Browse extensive book collection via Open Library API
- 🔍 Search the catalog, filter by author, or share a category link with paginated results
- ❤️ Save favorite books
- 📝 Create custom reading lists
- 🌙 Dark/Light mode support
- 🌍 Multilingual support (English/Arabic)
- 📱 Fully responsive design
- 📧 Contact form

The homepage illustrations load separately from the catalog. They follow the system's reduced-motion preference.

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Heroicons
- **API**: Open Library API


### Installation

1. Clone the repository:
```bash
git clone https://github.com/walidchy/books-libary.git
cd books-libary
```

2. Install dependencies:
```bash
npm ci
```
3. Start the development server:
```bash
npm run dev
``
4. Open your browser and visit `http://localhost:3000`

Vercel uses `vercel.json` to open app routes such as `/categories?subject=science` directly. Other static hosts need an equivalent fallback to `index.html`.


## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── contexts/           # React context providers
├── translations/       # Language files
└── main.jsx           # Application entry point
```




