import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SunIcon, MoonIcon, BookOpenIcon, Bars3Icon, XMarkIcon, LanguageIcon } from '@heroicons/react/24/outline';
import { HomeIcon, Squares2X2Icon, HeartIcon, InformationCircleIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

export const Header = ({ isDarkMode, toggleDarkMode }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => setIsMobileMenuOpen(false), [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { path: '/', label: t('header.home'), icon: HomeIcon },
    { path: '/categories', label: t('header.categories'), icon: Squares2X2Icon },
    { path: '/lists', label: t('header.myLists'), icon: HeartIcon },
    { path: '/about', label: t('header.about'), icon: InformationCircleIcon },
    { path: '/contact', label: t('header.contact'), icon: EnvelopeIcon }
  ];

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg' 
          : 'bg-white dark:bg-gray-900'
      } border-b border-gray-200/50 dark:border-gray-700/50`}>
        <div className="container-custom">
          <div className="flex h-16 items-center justify-between gap-2 lg:h-20">
            {/* Logo */}
            <Link 
              to="/" 
              className="group flex min-w-0 items-center gap-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-primary-400 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <BookOpenIcon className="relative h-8 w-8 md:h-10 md:w-10 text-primary-600 transform group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <span className="block text-sm font-bold leading-tight gradient-text min-[380px]:text-lg lg:text-xl">
                  {language === 'ar' ? 'المكتبة الرقمية' : 'Digital Library'}
                </span>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav aria-label={t('header.navigation')} className="hidden items-center gap-1 lg:flex">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  aria-current={isActiveRoute(path) ? 'page' : undefined}
                  className={`relative px-4 py-2 rounded-xl flex items-center space-x-2 rtl:space-x-reverse transition-all duration-200 ${
                    isActiveRoute(path)
                      ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                  {isActiveRoute(path) && (
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary-600 dark:bg-primary-400 rounded-full"></div>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-2">
              {/* Language toggle */}
              <button
                onClick={toggleLanguage}
                className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 group"
                aria-label={t('header.toggleLanguage')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative flex items-center space-x-1">
                  <LanguageIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    {language === 'ar' ? 'EN' : 'AR'}
                  </span>
                </div>
              </button>

              {/* Dark mode toggle */}
              <button
                onClick={toggleDarkMode}
                className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 group"
                aria-label={isDarkMode ? t('header.lightMode') : t('header.darkMode')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                {isDarkMode ? (
                  <SunIcon className="relative h-5 w-5 text-yellow-500 transform group-hover:rotate-180 transition-transform duration-500" />
                ) : (
                  <MoonIcon className="relative h-5 w-5 text-gray-600 transform group-hover:-rotate-12 transition-transform duration-500" />
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                ref={menuButton}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="min-h-[44px] rounded-xl bg-gray-100 p-2.5 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 lg:hidden"
                aria-label={t('header.toggleMenu')}
                aria-expanded={isMobileMenuOpen}
                aria-controls="library-mobile-navigation"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Bars3Icon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <div id="library-mobile-navigation" hidden={!isMobileMenuOpen} className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto lg:hidden">
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-xl">
          <nav aria-label={t('header.navigation')} className="container-custom py-4 space-y-1">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                aria-current={isActiveRoute(path) ? 'page' : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActiveRoute(path)
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{label}</span>
                {isActiveRoute(path) && (
                  <div className="ml-auto rtl:mr-auto rtl:ml-0 h-2 w-2 bg-primary-600 dark:bg-primary-400 rounded-full"></div>
                )}
              </Link>
            ))}
            
            {/* Language toggle in mobile menu */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl w-full text-left rtl:text-right text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
            >
              <LanguageIcon className="h-5 w-5" />
              <span className="font-medium">
                {language === 'ar' ? 'English' : 'العربية'}
              </span>
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile menu backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};
