
import React from 'react';
import { CONTINUE_READING_BOOKS, RECOMMENDED_BOOKS } from '../data/mockData';

const LibraryScreen: React.FC = () => {
  const allBooks = [...CONTINUE_READING_BOOKS, ...RECOMMENDED_BOOKS];

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mt-4 mb-6">
        <h2 className="text-2xl font-bold">My Library</h2>
        <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        {allBooks.map((book) => (
          <div key={book.id} className="flex flex-col gap-2">
            <div 
              className="w-full aspect-[3/4.5] bg-center bg-no-repeat bg-cover rounded-xl shadow-md border border-slate-100 dark:border-slate-800"
              style={{ backgroundImage: `url("${book.coverUrl}")` }}
            />
            <div className="pt-1">
              <p className="text-slate-900 dark:text-white text-sm font-bold truncate">{book.title}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs truncate">{book.author}</p>
              {book.progress && (
                <div className="mt-2">
                  <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${book.progress}%` }} />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-medium">{book.progress}% read</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LibraryScreen;
