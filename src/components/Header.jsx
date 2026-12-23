import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

const PAGES = [['/', 'home'], ['/categories', 'categories'], ['/lists', 'myLists'], ['/about', 'about'], ['/contact', 'contact']];

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 36 36" aria-hidden="true">
      <rect x="4" y="8" width="7" height="21" rx="1.5" fill="var(--leaf)" /><rect x="12.500" y="5" width="7" height="24" rx="1.500" fill="var(--lamp)" />
      <rect x="22" y="8.500" width="7" height="21" rx="1.500" fill="var(--rust)" transform="rotate(-14 25.500 29)" /><path d="M2 32h32" stroke="var(--ink)" strokeWidth="2.500" strokeLinecap="round" />
    </svg>
  );
}
export function Header({ isDarkMode, toggleDarkMode }) {
  const { pathname } = useLocation();
  const { language, toggleLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menu = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = e => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menu.current?.focus();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="topbar">
      <div className="wrap">
        <Link to="/" className="brand"><Logo />{language === 'ar' ? 'المكتبة الرقمية' : 'Digital Library'}</Link>
        <nav id="site-navigation" aria-label={t('header.navigation')} data-open={open}>
          {PAGES.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'}>{t('header.' + label)}</NavLink>)}
        </nav>
        <div className="switches">
          <button type="button" className="tool text" onClick={toggleLanguage} aria-label={t('header.toggleLanguage')} lang={language === 'ar' ? 'en' : 'ar'}>{language === 'ar' ? 'EN' : 'عربي'}</button>
          <button type="button" className="tool" onClick={toggleDarkMode} aria-label={t(isDarkMode ? 'header.lightMode' : 'header.darkMode')}>{isDarkMode ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}</button>
          <button type="button" ref={menu} className="tool menu" onClick={() => setOpen(!open)} aria-label={t('header.toggleMenu')} aria-expanded={open} aria-controls="site-navigation">{open ? <XMarkIcon aria-hidden="true" /> : <Bars3Icon aria-hidden="true" />}</button>
        </div>
      </div>
    </header>
  );
}
