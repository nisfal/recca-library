
import React from 'react';
import { CONTINUE_READING_BOOKS, RECOMMENDED_BOOKS, TRENDING_BOOKS } from '../data/mockData';
import ContinueReadingCard from '../components/ContinueReadingCard';
import RecommendedCard from '../components/RecommendedCard';
import TrendingItem from '../components/TrendingItem';

const HomeScreen: React.FC = () => {
  return (
    <div className="pb-8">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-20 border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md">
        <div className="flex size-12 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9Z9_2qCGby3LuCGnotQV8kTBavLI2ZAvnCnA4EpTGCuiFr3T6kKy5JDjhVt0BEy8ca1MMV7Mg-jwWhvyouYWQXNqTN0qmp0i3fzqWsS7OcqbLSM5Ni7APv8esF45uAsr9d2jeLIafupWRKPbA_6d55A_axFQTr97OPGhDYlZWCzn8miPDTAd1RKdkOjnBmTd8GdP3_QVRw3NqwGnoce7wlZBnrGTN8XqjwtC8Fl7ProKZVS9r3f0hEkandvglO7eFXkgowggTOVY")' }}
          />
        </div>
        <div className="flex-1 px-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Welcome back,</p>
          <h2 className="text-lg font-bold leading-tight tracking-tight">Alex Rivera</h2>
        </div>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-white shadow-sm border border-slate-100 dark:border-slate-700 transition-transform active:scale-90">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4">
        <label className="flex flex-col min-w-40 h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 overflow-hidden">
            <div className="text-slate-400 flex bg-white dark:bg-slate-800 items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="form-input flex w-full min-w-0 flex-1 border-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-0 placeholder:text-slate-400 px-4 text-base font-normal"
              placeholder="Books, authors, or genres" 
            />
          </div>
        </label>
      </div>

      {/* Continue Reading Section */}
      <div className="mt-2">
        <h3 className="text-lg font-bold leading-tight tracking-tight px-4 pb-3">Continue Reading</h3>
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-4 pb-2">
          {CONTINUE_READING_BOOKS.map(book => (
            <ContinueReadingCard key={book.id} book={book} />
          ))}
        </div>
      </div>

      {/* Recommended for You */}
      <div className="mt-8">
        <div className="flex items-center justify-between px-4 pb-3">
          <h3 className="text-lg font-bold leading-tight tracking-tight">Recommended for You</h3>
          <button className="text-primary text-sm font-semibold hover:underline active:opacity-70 transition-opacity">See all</button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-4 pb-2">
          {RECOMMENDED_BOOKS.map(book => (
            <RecommendedCard key={book.id} book={book} />
          ))}
        </div>
      </div>

      {/* Trending Now */}
      <div className="mt-8">
        <div className="flex items-center justify-between px-4 pb-3">
          <h3 className="text-lg font-bold leading-tight tracking-tight">Trending Now</h3>
          <button className="text-primary text-sm font-semibold hover:underline active:opacity-70 transition-opacity">See all</button>
        </div>
        <div className="flex flex-col px-4 gap-4">
          {TRENDING_BOOKS.map(book => (
            <TrendingItem key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
