
import React from 'react';
import { Book } from '../types';

interface TrendingItemProps {
  book: Book;
}

const TrendingItem: React.FC<TrendingItemProps> = ({ book }) => {
  return (
    <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:border-primary/20 active:scale-[0.98] cursor-pointer">
      <div className="text-xl font-bold text-slate-300 dark:text-slate-700 w-6 text-center">
        {book.trendingRank}
      </div>
      <div 
        className="w-14 h-20 bg-center bg-no-repeat bg-cover rounded-lg flex-shrink-0 shadow-sm"
        style={{ backgroundImage: `url("${book.coverUrl}")` }}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <p className="text-slate-900 dark:text-white text-sm font-bold truncate">{book.title}</p>
        <p className="text-slate-500 dark:text-slate-400 text-xs truncate">{book.author}</p>
      </div>
      <div className="flex items-center gap-1 text-primary">
        <span className="material-symbols-outlined text-sm font-bold">trending_up</span>
      </div>
    </div>
  );
};

export default TrendingItem;
