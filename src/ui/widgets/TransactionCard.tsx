import { cn } from '@/lib/utils';

import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';
import Decimal from 'decimal.js';

export interface TransactionCardProps {
  content: { subtitle: string };
  detail: { title: string; subtitle: string };
  hash?: string;
  isReceived: boolean;
  children?: React.ReactNode;
}

export default function TransactionCard(props: TransactionCardProps) {
  return (
    <Slots.Slot>
      {/* <Slots.Slot.SlotMarker>
        <div className="w-12 h-12 mr-4 rounded-full overflow-hidden">
          <img className="w-full h-full object-cover" src={props.image.url} />
        </div>
      </Slots.Slot.SlotMarker> */}
      <Slots.Slot.SlotContent className="flex justify-between card-main-content w-full">
        <div className="w-full">
          <div className="flex w-full justify-between">
            <div className="content">
              {/* <Typography tag="p" variant={'title'} className="text-left">
                {props.content.title}
              </Typography> */}
              <Typography tag="p" variant={'subtitle'} className="text-left">
                {props.content.subtitle}
              </Typography>
            </div>
            <div className="text-end detail">
              <Typography
                tag="p"
                variant={'title'}
                className={cn('text-right', props.isReceived && 'text-green')}
              >
                {(props.isReceived ? '+' : '-') +
                  new Decimal(props.detail.title).toFixed(2) +
                  ' TON'}
              </Typography>
              <Typography
                tag="p"
                variant={'subtitle'}
                className={cn('text-right', props.isReceived && 'text-green')}
              >
                {props.detail.subtitle}
              </Typography>
            </div>
          </div>
          {props.children && <>{props.children}</>}
        </div>
      </Slots.Slot.SlotContent>
    </Slots.Slot>
  );
}
