import React, { ReactHTML } from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const typographyVariants = cva('text-center m-0 p-0 font-roboto', {
  variants: {
    variant: {
      title: 'text-base text-tg-title', //17px white
      subtitle: 'text-sm text-tg-subtitle', //15px grey
      caption: 'text-xs text-tg-subtitle', // 13px grey
      button: 'text-xs text-tg-button-text', //13px white
      slogan: 'font-alata text-xl text-tg-title', // 46px white
      heading: 'text-xl text-tg-title', // 32px white
    },
    size: {
      normal: 'font-normal', //400
      medium: 'font-medium', //500
      semibold: 'font-semibold', //600
      bold: 'font-bold', //700
    },
    color: {
      green: 'text-green',
      blue: 'text-blue',
    },
  },
  defaultVariants: {
    variant: 'title',
    size: 'normal',
  },
});

type TypographyTag = keyof Pick<ReactHTML, 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'>;

export interface TypographyProps<T extends TypographyTag> {
  tag: T;
}

export interface TypographyWithVariantProps<T extends TypographyTag>
  extends TypographyProps<T>,
    Omit<React.HTMLAttributes<JSX.IntrinsicElements[T]>, 'color'>, // Omit the conflicting 'color' property
    VariantProps<typeof typographyVariants> {}

export default function Typography<T extends TypographyTag>({
  tag,
  children,
  className,
  variant,
  size,
  color,
  ...rest
}: TypographyWithVariantProps<T>) {
  return React.createElement(
    tag,
    { className: cn(typographyVariants({ variant, size, color, className })), ...rest },
    children,
  );
}
