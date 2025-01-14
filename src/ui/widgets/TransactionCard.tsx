import { cn } from '@/lib/utils';

import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';

type Detail = {
  title: string;
  subtitle: string;
};

export interface CardDetails {
  image: {
    url: string;
  };
  content: Detail;
  detail: Detail;
  address?: string;
  children?: React.ReactNode;
}

export default function TransactionCard(props: CardDetails) {
  const isReceived = props.detail.subtitle === 'Received';
  return (
    <Slots.Slot className="relative">
      <Slots.Slot.SlotMarker>
        <div className="w-12 h-12 mr-4 rounded-full overflow-hidden">
          <img className="w-full h-full object-cover" src={props.image.url} />
        </div>
      </Slots.Slot.SlotMarker>
      <Slots.Slot.SlotContent
        className={cn('flex justify-between card-main-content w-full', props.children && 'pb-8')}
      >
        <div className="content">
          <Typography tag="p" variant={'title'} className="text-left">
            {props.content.title}
          </Typography>
          <Typography tag="p" variant={'subtitle'} className="text-left">
            {props.content.subtitle}
          </Typography>
        </div>
        <div className="text-end detail">
          <Typography
            tag="p"
            variant={'title'}
            className={cn('text-right', isReceived && 'text-green')}
          >
            {(isReceived ? '+' : '-') + props.detail.title}
          </Typography>
          <Typography
            tag="p"
            variant={'subtitle'}
            className={cn('text-right', isReceived && 'text-green')}
          >
            {props.detail.subtitle}
          </Typography>
        </div>
        {props.children && <>{props.children}</>}
      </Slots.Slot.SlotContent>
    </Slots.Slot>
  );
}
