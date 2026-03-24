"use client";

import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';

ChartJS.register(ArcElement, Tooltip, Legend);

export function DistributionChart() {
  const { distributionChart } = useDashboardStore();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          color: '#71717a', // zinc-500
        }
      },
    },
    animation: {
      duration: 1000,
    },
    cutout: '75%',
  };

  return (
    <Card className="p-6 h-80 flex flex-col">
      <div className="mb-4 text-center">
        <Typography variant="h4">Distribución de Usuarios</Typography>
      </div>
      <div className="flex-1 flex items-center justify-center relative w-full h-full pb-2">
        <Doughnut options={options} data={distributionChart} />
      </div>
    </Card>
  );
}
