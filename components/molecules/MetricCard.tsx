"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { Badge } from '../atoms/Badge';

interface MetricCardProps {
  label: string;
  value: string | number;
  change: number;
}

export function MetricCard({ label, value, change }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card className="p-5 h-full flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
        <Typography variant="span" className="font-medium mb-3 block">
          {label}
        </Typography>
        <div className="flex items-end justify-between">
          <Typography variant="h2">{value}</Typography>
          <Badge value={change} isPercentage />
        </div>
      </Card>
    </motion.div>
  );
}
