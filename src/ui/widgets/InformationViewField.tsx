import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import Typography from '@/ui/components/Typography';

const informationViewFieldVariants = cva('flex w-full', {
  variants: {
    variant: {
      horizontal: 'flex-row items-center justify-between',
      vertical: 'flex-col items-start justify-start gap-1',
    },
  },
  defaultVariants: {
    variant: 'horizontal',
  },
});

interface InformationViewFieldProps extends VariantProps<typeof informationViewFieldVariants> {
  heading: React.ReactNode;
  description: React.ReactNode;
}

const InformationViewField = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & InformationViewFieldProps
>(({ className, variant, heading, description, ...props }, ref) => (
  <div ref={ref} className={cn(informationViewFieldVariants({ variant, className }))} {...props}>
    <Typography tag="h4" variant="subtitle" className="text-left ">
      {heading}
    </Typography>
    <Typography
      tag="span"
      variant="title"
      className={cn(
        'text-right w-[calc(50%)] overflow-hidden whitespace-nowrap text-ellipsis',
        variant === 'vertical' ? 'w-[calc(100%)] text-left' : '',
      )}
    >
      {description}
    </Typography>
  </div>
));

export { InformationViewField };
