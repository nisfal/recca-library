
import React from 'react';
import { Book } from '../types';

interface RecommendedCardProps {
  book: Book;
}

const RecommendedCard: React.FC<RecommendedCardProps> = ({ book }) => {
  return (
    <div className="flex flex-col gap-2 min-w-[140px] w-[140px] transition-transform active:scale-95 cursor-pointer group">
      <div 
        className="w-full aspect-[3/4.5] bg-center bg-no-repeat bg-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow border border-transparent dark:border-slate-800"
        style={{ backgroundImage: `url("${book.coverUrl}")` }}
      />
      <div className="pt-1">
        <p className="text-slate-900 dark:text-white text-sm font-bold truncate">{book.title}</p>
        <p className="text-slate-500 dark:text-slate-400 text-xs truncate">{book.author}</p>
      </div>
    </div>
  );
};

export default RecommendedCard;
