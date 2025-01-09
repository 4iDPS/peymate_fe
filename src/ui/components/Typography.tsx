import React, { ReactHTML, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const typographyVariants = cva('flex justify-center items-center text-center m-0 p-0 font-roboto', {
  variants: {
    variant: {
      title: 'text-base text-tg-title', //17px white
      subtitle: 'text-sm text-tg-subtitle', //15px grey
      caption: 'text-xs text-tg-subtitle', // 13px grey
      button: 'text-sm text-tg-button-text', //15px white
    },
    size: {
      normal: 'font-normal', //400
      medium: 'font-medium', //500
      semibold: 'font-semibold', //600
      bold: 'font-bold', //700
    },
    color: {
      green: 'text-tg-green',
      blue: 'text-tg-blue',
    },
  },
  defaultVariants: {
    variant: 'title',
  },
});

export interface TypographyProps {
  tag: keyof Pick<ReactHTML, 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'>;
  children: ReactNode;
  className?: string;
}

export interface TypographyWithVariantProps
  extends TypographyProps,
    VariantProps<typeof typographyVariants> {
  asChild?: boolean;
}

export default function Typography({
  tag,
  children,
  className,
  variant,
}: TypographyWithVariantProps) {
  return React.createElement(
    tag,
    { className: cn(typographyVariants({ variant, className })) },
    children,
  );
}
