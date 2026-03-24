"use client";

import React from 'react';
import { DashboardLayout } from '../components/templates/DashboardLayout';
import { useDashboardStore } from '../store/useDashboardStore';
import { MetricCard } from '../components/molecules/MetricCard';
import { RevenueChart } from '../components/organisms/RevenueChart';
import { CategoryChart } from '../components/organisms/CategoryChart';
import { DistributionChart } from '../components/organisms/DistributionChart';
import { Typography } from '../components/atoms/Typography';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { metrics } = useDashboardStore();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-2">
        <Typography variant="h2">Resumen General</Typography>
        <Typography variant="p">Bienvenido de vuelta, aquí está el rendimiento del negocio.</Typography>
      </div>
      
      {/* Panel de Métricas (Framer Motion Staggering) */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
      >
        <MetricCard {...metrics.revenue} />
        <MetricCard {...metrics.users} />
        <MetricCard {...metrics.conversion} />
        <MetricCard {...metrics.retention} />
      </motion.div>

      {/* Grid de Gráficos de Datos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 mt-6">
        {/* Gráfico principal de Ingresos (Ocupa 2 columnas en lg) */}
        <RevenueChart />
        {/* Gráfico de Categoría (Ocupa 1 columna en lg) */}
        <CategoryChart />
        
        {/* Fila Inferior con Gráfico de Anillo y Módulos de demostración */}
        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="col-span-1 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center p-6 h-64 md:h-80 opacity-60">
             <Typography variant="span" className="text-center">Espacio reservado (Organism)</Typography>
          </div>
          
          <div className="col-span-1">
            <DistributionChart />
          </div>
          
          <div className="col-span-1 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center p-6 h-64 md:h-80 opacity-60">
             <Typography variant="span" className="text-center">Integración de Datos Futuros</Typography>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
