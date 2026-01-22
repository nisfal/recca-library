
import React from 'react';
import { Book } from '../types';

interface ContinueReadingCardProps {
  book: Book;
}

const ContinueReadingCard: React.FC<ContinueReadingCardProps> = ({ book }) => {
  return (
    <div className="flex flex-col gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl min-w-[280px] shadow-sm border border-slate-100 dark:border-slate-800 transition-transform active:scale-95 cursor-pointer">
      <div className="flex gap-4">
        <div 
          className="w-20 h-28 bg-center bg-no-repeat bg-cover rounded-lg flex-shrink-0 shadow-md"
          style={{ backgroundImage: `url("${book.coverUrl}")` }}
        />
        <div className="flex flex-col justify-center overflow-hidden">
          <p className="text-slate-900 dark:text-white text-base font-bold truncate">{book.title}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal truncate">{book.author}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-center">
          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium">{book.progress}% Completed</p>
          <p className="text-slate-400 text-[10px] font-normal uppercase tracking-wider">{book.pagesLeft} pages left</p>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
          <div 
            className="h-1.5 rounded-full bg-primary transition-all duration-500" 
            style={{ width: `${book.progress}%` }} 
          />
        </div>
      </div>
    </div>
  );
};

export default ContinueReadingCard;
