
import React from 'react';

const ProfileScreen: React.FC = () => {
  return (
    <div className="p-4 space-y-8">
      <div className="flex flex-col items-center mt-8 gap-4">
        <div 
          className="size-24 rounded-full border-4 border-primary p-1 bg-white dark:bg-slate-800"
        >
          <div 
            className="w-full h-full rounded-full bg-cover bg-center"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9Z9_2qCGby3LuCGnotQV8kTBavLI2ZAvnCnA4EpTGCuiFr3T6kKy5JDjhVt0BEy8ca1MMV7Mg-jwWhvyouYWQXNqTN0qmp0i3fzqWsS7OcqbLSM5Ni7APv8esF45uAsr9d2jeLIafupWRKPbA_6d55A_axFQTr97OPGhDYlZWCzn8miPDTAd1RKdkOjnBmTd8GdP3_QVRw3NqwGnoce7wlZBnrGTN8XqjwtC8Fl7ProKZVS9r3f0hEkandvglO7eFXkgowggTOVY")' }}
          />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold">Alex Rivera</h2>
          <p className="text-slate-500 text-sm">Passionate Reader & Tech Enthusiast</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl text-center border border-slate-100 dark:border-slate-800 shadow-sm">
          <p className="text-xl font-bold text-primary">12</p>
          <p className="text-[10px] uppercase font-bold text-slate-400">Books</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl text-center border border-slate-100 dark:border-slate-800 shadow-sm">
          <p className="text-xl font-bold text-primary">48</p>
          <p className="text-[10px] uppercase font-bold text-slate-400">Hours</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl text-center border border-slate-100 dark:border-slate-800 shadow-sm">
          <p className="text-xl font-bold text-primary">5</p>
          <p className="text-[10px] uppercase font-bold text-slate-400">Finished</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg px-2">Account Settings</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-700">
          <div className="p-4 flex items-center justify-between transition-colors active:bg-slate-50 dark:active:bg-slate-700 cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-500">settings</span>
              <span className="font-medium">Preferences</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
          <div className="p-4 flex items-center justify-between transition-colors active:bg-slate-50 dark:active:bg-slate-700 cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-500">bookmark</span>
              <span className="font-medium">Saved Quotes</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
          <div className="p-4 flex items-center justify-between transition-colors active:bg-slate-50 dark:active:bg-slate-700 cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-500">dark_mode</span>
              <span className="font-medium">Theme Mode</span>
            </div>
            <div className="w-10 h-6 bg-primary rounded-full relative">
               <div className="absolute right-1 top-1 size-4 bg-white rounded-full shadow-sm" />
            </div>
          </div>
        </div>
      </div>

      <button className="w-full py-4 bg-red-50 text-red-600 dark:bg-red-900/10 dark:text-red-400 rounded-2xl font-bold shadow-sm transition-all active:scale-[0.98]">
        Sign Out
      </button>
    </div>
  );
};

export default ProfileScreen;
