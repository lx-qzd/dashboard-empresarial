import { create } from 'zustand';

export type DateRange = '7d' | '30d' | 'ytd';

export interface Metric {
  label: string;
  value: string;
  change: number; // Percentage change
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
  }[];
}

interface DashboardState {
  dateRange: DateRange;
  metrics: {
    revenue: Metric;
    users: Metric;
    conversion: Metric;
    retention: Metric;
  };
  revenueChart: ChartData;
  categoryChart: ChartData;
  distributionChart: ChartData;
  setDateRange: (range: DateRange) => void;
}

// Mock Data Generators for different date ranges
const generateMockData = (range: DateRange) => {
  const multiplier = range === '7d' ? 1 : range === '30d' ? 4 : 12;
  
  return {
    metrics: {
      revenue: {
        label: 'Ingresos Totales',
        value: `$${(12500 * multiplier).toLocaleString()}`,
        change: range === '7d' ? 12.5 : range === '30d' ? 8.2 : 24.5,
      },
      users: {
        label: 'Usuarios Activos',
        value: `${(1500 * multiplier).toLocaleString()}`,
        change: range === '7d' ? 5.2 : range === '30d' ? -2.1 : 15.0,
      },
      conversion: {
        label: 'Tasa de Conversión',
        value: `${(3.2 + (multiplier * 0.1)).toFixed(1)}%`,
        change: range === '7d' ? -1.5 : range === '30d' ? 4.5 : 8.0,
      },
      retention: {
        label: 'Retención de Clientes',
        value: `${(78 + (multiplier * 0.5)).toFixed(1)}%`,
        change: range === '7d' ? 2.1 : range === '30d' ? 1.5 : 5.4,
      }
    },
    revenueChart: {
      labels: range === '7d' 
        ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
        : range === '30d' 
          ? ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4']
          : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      datasets: [
        {
          label: 'Ingresos',
          data: range === '7d'
            ? [1200, 1900, 1500, 2200, 1800, 2500, 2100]
            : range === '30d'
              ? [8500, 12000, 10500, 15000]
              : [35000, 42000, 38000, 55000, 48000, 62000, 59000, 71000, 65000, 82000, 78000, 95000],
          borderColor: '#10b981', // emerald-500
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
        }
      ]
    },
    categoryChart: {
      labels: ['SaaS', 'Servicios', 'Consultoría', 'Soporte'],
      datasets: [
        {
          label: 'Rendimiento por Categoría',
          data: [
            4500 * multiplier, 
            3200 * multiplier, 
            2100 * multiplier, 
            1500 * multiplier
          ],
          backgroundColor: '#3b82f6', // blue-500
        }
      ]
    },
    distributionChart: {
      labels: ['Nuevos', 'Recurrentes', 'Inactivos'],
      datasets: [
        {
          label: 'Distribución de Usuarios',
          data: [35, 50, 15],
          backgroundColor: [
            '#8b5cf6', // violet-500
            '#14b8a6', // teal-500
            '#f43f5e', // rose-500
          ],
        }
      ]
    }
  };
};

export const useDashboardStore = create<DashboardState>((set) => ({
  dateRange: '7d',
  ...generateMockData('7d'),
  setDateRange: (range: DateRange) => 
    set(() => ({
      dateRange: range,
      ...generateMockData(range),
    })),
}));
