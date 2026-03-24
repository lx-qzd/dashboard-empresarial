"use client";

import React from 'react';
import { useDashboardStore, DateRange } from '../../store/useDashboardStore';
import { Button } from '../atoms/Button';

export function DateSelector() {
  const { dateRange, setDateRange } = useDashboardStore();
  
  const options: { label: string; value: DateRange }[] = [
    { label: 'Últimos 7 días', value: '7d' },
    { label: 'Últimos 30 días', value: '30d' },
    { label: 'Este año (YTD)', value: 'ytd' },
  ];

  return (
    <div className="inline-flex bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-lg gap-1 border border-zinc-200 dark:border-zinc-800">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={dateRange === option.value ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setDateRange(option.value)}
          className={`px-3 py-1.5 ${dateRange === option.value ? 'shadow-sm' : ''}`}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
