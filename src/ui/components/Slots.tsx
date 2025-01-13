import React from 'react';
import { cn } from '@/lib/utils';

interface SlotsType
  extends React.ForwardRefExoticComponent<
    React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>
  > {
  Slot: SlotType;
}

interface SlotType
  extends React.ForwardRefExoticComponent<
    React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>
  > {
  SlotMarker: React.ForwardRefExoticComponent<
    React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>
  >;
  SlotContent: React.ForwardRefExoticComponent<
    React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>
  >;
}

const Slots = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'w-full h-min rounded-xl bg-tg-background flex flex-col justify-center items-center',
        className,
      )}
      {...props}
    />
  ),
) as SlotsType;
Slots.displayName = 'Slots';

const Slot = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'w-full h-min pl-4 flex justify-between items-center [&:not(:last-child)>:last-child]:border-b-[0.5px]',
        className,
      )}
      {...props}
    />
  ),
) as SlotType;
Slot.displayName = 'Slot';

const SlotMarker = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('h-min flex grow items-center', className)} {...props} />
  ),
);
SlotMarker.displayName = 'SlotMarker';

const SlotContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'h-full w-full flex grow-[3] items-center py-3 gap-4 pr-4 border-tg-border overflow-hidden',
        className,
      )}
      {...props}
    />
  ),
);
SlotContent.displayName = 'SlotContent';

Slot.SlotMarker = SlotMarker;
Slot.SlotContent = SlotContent;
Slots.Slot = Slot;

export { Slots };
