import React from 'react';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';

interface TypographyProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
  className?: string;
}

export function Typography({ variant = 'p', children, className = '' }: TypographyProps) {
  const variants: Record<TypographyVariant, string> = {
    h1: "text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50",
    h2: "text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50",
    h3: "text-xl font-semibold text-zinc-900 dark:text-zinc-50",
    h4: "text-lg font-medium text-zinc-900 dark:text-zinc-50",
    p: "text-base text-zinc-600 dark:text-zinc-400",
    span: "text-sm text-zinc-500 dark:text-zinc-500",
  };
  
  const Component = variant;
  
  return (
    <Component className={`${variants[variant]} ${className}`}>
      {children}
    </Component>
  );
}
