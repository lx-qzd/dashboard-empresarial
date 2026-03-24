"use client";

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function RevenueChart() {
  const { revenueChart } = useDashboardStore();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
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
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false
    }
  };

  return (
    <Card className="p-6 col-span-1 lg:col-span-2 h-96 flex flex-col">
      <div className="mb-6">
        <Typography variant="h3">Evolución de Ingresos</Typography>
        <Typography variant="span">Comparativa según periodo seleccionado</Typography>
      </div>
      <div className="flex-1 relative w-full h-full">
        <Line options={options} data={revenueChart} />
      </div>
    </Card>
  );
}
