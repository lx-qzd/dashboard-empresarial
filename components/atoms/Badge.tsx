import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function Badge({ value, isPercentage = false }: { value: number; isPercentage?: boolean }) {
  const isPositive = value >= 0;
  
  const colorClass = isPositive 
    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" 
    : "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400";
    
  return (
    <div className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
      {Math.abs(value)}{isPercentage ? '%' : ''}
    </div>
  );
}
