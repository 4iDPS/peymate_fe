import { cn } from '@/lib/utils';
import React from 'react';

export interface Detail {
  title: string;
  subtitle: string;
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

function Card({ className, ...rest }: CardProps) {
  return (
    <div
      className={cn('flex gap-2.5 rounded-2xl bg-tg-background py-3 px-4', className)}
      {...rest}
    />
  );
}

function CardIcon({ className, ...rest }: CardProps) {
  return <div className={cn('flex items-center', className)} {...rest} />;
}
function CardBody({ className, ...rest }: CardProps) {
  return <div className={cn('w-full card-main-container', className)} {...rest} />;
}

export { Card, CardIcon, CardBody };
