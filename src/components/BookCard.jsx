import { ListIcon } from '../components/ListIcon';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, CalendarIcon, UserIcon, BookOpenIcon, ArrowUpRightIcon, DocumentTextIcon, EllipsisVerticalIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import { useLanguage } from '../contexts/LanguageContext';
import { useReadingLists } from '../contexts/ReadingListsContext';
import { AddToListModal } from './AddToListModal';

export const BookCard = ({ book, onFavorite, isFavorite, onRemoveFromList, showRemoveButton }) => {
  const { t } = useLanguage();
  const { getBookLists } = useReadingLists();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showAddToList, setShowAddToList] = useState(false);
  const bookLists = getBookLists(book.key);
  
  return (
    <>
      <motion.div 
        whileHover={{ y: -3 }}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="group card h-full flex flex-col relative overflow-hidden shadow-sm hover:shadow-lg dark:shadow-none"
      >
        {/* Image container */}
        <div className="relative h-72 overflow-hidden bg-[#edeade] dark:bg-gray-800">
          {/* Loading skeleton */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 skeleton"></div>
          )}
          
          {/* Book cover image */}
          {!imageError ? (
            <img 
              loading="lazy" decoding="async" src={book.coverUrl}
              alt={book.title}
              className={`w-full h-full object-contain p-5 drop-shadow-lg transition-all duration-500 ${
                imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              } motion-safe:group-hover:scale-105`}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(true);
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800">
              <BookOpenIcon className="h-20 w-20 text-gray-400 dark:text-gray-600" />
            </div>
          )}
          
          {/* Action buttons */}
          <div className="absolute top-3 end-3 flex gap-2 z-20">
            {showRemoveButton ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFromList();
                }}
                className="p-3 bg-red-500 text-white backdrop-blur-sm rounded-full shadow-sm hover:shadow-lg transform hover:scale-110 transition-all duration-200"
                aria-label={t('lists.removeFromList') + ' ' + book.title}
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            ) : (
              <>
                {/* Add to list button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowAddToList(true);
                  }}
                  className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-lg transform hover:scale-110 transition-all duration-200"
                  aria-haspopup="dialog" aria-label={t('lists.addToList') + ' ' + book.title}
                >
                  <EllipsisVerticalIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                </button>
                
                {/* Favorite button */}
                {onFavorite && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onFavorite(book);
                    }}
                    className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-lg transform hover:scale-110 transition-all duration-200 group/btn"
                    aria-pressed={isFavorite}
                    aria-label={(isFavorite ? t('book.removeFromFavorites') : t('book.addToFavorites')) + ' ' + book.title}
                  >
                    <div className="relative">
                      {isFavorite ? (
                        <HeartSolidIcon className="h-5 w-5 text-red-500 animate-scale-in" />
                      ) : (
                        <HeartIcon className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover/btn:text-red-500 transition-colors" />
                      )}
                    </div>
                  </button>
                )}
              </>
            )}
            
          </div>
          
          {/* List indicators */}
          {bookLists.length > 0 && !showRemoveButton && (
            <div className="absolute top-3 start-3 flex flex-wrap gap-1 max-w-[60%] z-20">
              {bookLists.slice(0, 3).map((list) => (
                <span
                  key={list.id}
                  className="px-2 py-1 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-medium text-gray-700 dark:text-gray-300"
                  title={list.name}
                >
                  <ListIcon list={list} />
                </span>
              ))}
              {bookLists.length > 3 && (
                <span className="px-2 py-1 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-medium text-gray-700 dark:text-gray-300">
                  +{bookLists.length - 3}
                </span>
              )}
            </div>
          )}
          
        </div>
        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {book.title}
          </h3>
          
          {/* Author */}
          <div className="flex items-center gap-2 mb-3">
            <UserIcon className="h-4 w-4 text-gray-400" />
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {book.authors.join(', ')}
            </p>
          </div>
          
          {book.averageRating > 0 && (
            <div className="flex items-center gap-2 text-sm mb-2">
              <StarSolidIcon aria-hidden="true" className="h-4 w-4 text-amber-500" />
              <span>{book.averageRating.toFixed(1)} / 5</span>
              {book.ratingsCount > 0 && <span>({book.ratingsCount.toLocaleString()})</span>}
            </div>
          )}

          {/* Description preview */}
          {book.description && (
            <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
              {book.description}
            </p>
          )}
          
          {/* Publication info */}
          <div className="mt-auto pt-3 border-t border-gray-100 dark:border-gray-700 space-y-2">
            {book.firstPublishYear && (
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-gray-400" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t('book.published')} {book.firstPublishYear}
                </p>
              </div>
            )}
            {book.pageCount && (
              <div className="flex items-center gap-2">
                <DocumentTextIcon className="h-4 w-4 text-gray-400" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {book.pageCount} {t('book.pages')}
                </p>
              </div>
            )}
          </div>
        </div>
        
        {book.infoLink && (
          <a href={book.infoLink} target="_blank" rel="noopener noreferrer"
            className="mx-5 mb-4 inline-flex min-h-[44px] items-center justify-between border-t border-gray-200 dark:border-gray-700 text-sm font-semibold text-primary-700 dark:text-primary-300">
            {t('book.viewDetails')}<span className="sr-only"> {book.title}</span>
            <ArrowUpRightIcon aria-hidden="true" className="w-4 h-4" />
          </a>
        )}
      </motion.div>

      {/* Add to List Modal */}
      {showAddToList && (
        <AddToListModal
          book={book}
          onClose={() => setShowAddToList(false)}
        />
      )}
    </>
  );
};
