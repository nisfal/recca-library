
import React, { useState } from 'react';

const categories = [
  { name: 'Fiction', icon: 'auto_stories', color: 'bg-blue-100 text-blue-600' },
  { name: 'Self-Help', icon: 'psychology', color: 'bg-green-100 text-green-600' },
  { name: 'Sci-Fi', icon: 'rocket_launch', color: 'bg-purple-100 text-purple-600' },
  { name: 'History', icon: 'history_edu', color: 'bg-orange-100 text-orange-600' },
  { name: 'Biography', icon: 'badge', color: 'bg-pink-100 text-pink-600' },
  { name: 'Technology', icon: 'terminal', color: 'bg-cyan-100 text-cyan-600' },
];

const ExploreScreen: React.FC = () => {
  const [search, setSearch] = useState('');

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-2xl font-bold mt-4">Explore</h2>
      
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for your next read..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl border-none bg-white dark:bg-slate-800 shadow-sm focus:ring-2 focus:ring-primary ring-1 ring-slate-100 dark:ring-slate-700"
        />
      </div>

      <div>
        <h3 className="text-lg font-bold mb-4">Popular Categories</h3>
        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div 
              key={cat.name} 
              className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-transform active:scale-95 cursor-pointer"
            >
              <div className={`p-3 rounded-full ${cat.color} mb-3`}>
                <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
              </div>
              <span className="font-semibold text-sm">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-primary text-lg">Daily Discovery</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">Find something new every day based on your taste.</p>
        </div>
        <span className="material-symbols-outlined text-primary text-3xl">auto_fix_high</span>
      </div>
    </div>
  );
};

export default ExploreScreen;
