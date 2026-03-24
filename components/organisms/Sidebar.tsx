import React from 'react';
import { LayoutDashboard, Users, PieChart, Settings, LogOut } from 'lucide-react';
import { Typography } from '../atoms/Typography';

export function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Users, label: 'Usuarios' },
    { icon: PieChart, label: 'Reportes' },
    { icon: Settings, label: 'Configuración' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-900 dark:bg-white rounded-lg flex items-center justify-center shadow-md">
            <div className="w-4 h-4 bg-white dark:bg-zinc-900 rounded-sm" />
          </div>
          <Typography variant="h3" className="font-bold tracking-tight">Acme Corp</Typography>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm
              ${item.active 
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800/80 dark:text-zinc-50 shadow-sm' 
                : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900/50 dark:hover:text-zinc-50'
              }`}
          >
            <item.icon className={`w-5 h-5 ${item.active ? 'text-zinc-900 dark:text-zinc-50' : 'text-zinc-500 dark:text-zinc-400'}`} />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900/50 dark:hover:text-zinc-50">
          <LogOut className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
          Cerrar Sesión
        </a>
      </div>
    </aside>
  );
}
