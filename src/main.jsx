import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/figtree'
import '@fontsource-variable/noto-naskh-arabic'
import '@fontsource-variable/noto-sans-arabic'
import App from './App'
import { LanguageProvider } from './contexts/LanguageContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider><App /></LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

// Fade the opening screen once the app shell has painted.
const splash = document.getElementById('splash')
if (splash) {
  requestAnimationFrame(() => requestAnimationFrame(() => splash.classList.add('gone')))
  splash.addEventListener('transitionend', () => splash.remove(), { once: true })
  setTimeout(() => splash.remove(), 1200)
}
