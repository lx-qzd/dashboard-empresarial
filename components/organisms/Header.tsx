import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { DateSelector } from '../molecules/DateSelector';

export function Header() {
  return (
    <header className="bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 -ml-2 text-zinc-600 hover:bg-zinc-100 rounded-lg dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="relative hidden sm:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Buscar reporte..." 
              className="pl-9 pr-4 py-2 bg-zinc-100 dark:bg-zinc-900 border border-transparent rounded-lg text-sm focus:outline-none focus:border-zinc-300 dark:focus:border-zinc-700 focus:bg-white dark:focus:bg-zinc-950 dark:text-zinc-100 w-64 lg:w-80 transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <DateSelector />
          <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block"></div>
          <button className="relative p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-950"></span>
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-400 border-2 border-white dark:border-zinc-800 shadow-sm cursor-pointer ml-1"></div>
        </div>
      </div>
    </header>
  );
}
