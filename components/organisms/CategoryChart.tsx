"use client";

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export function CategoryChart() {
  const { categoryChart } = useDashboardStore();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(161, 161, 170, 0.1)', 
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    animation: {
      duration: 1000,
    }
  };

  return (
    <Card className="p-6 h-80 flex flex-col">
      <div className="mb-4">
        <Typography variant="h4">Rendimiento por Categoría</Typography>
      </div>
      <div className="flex-1 relative w-full h-full">
        <Bar options={options} data={categoryChart} />
      </div>
    </Card>
  );
}
