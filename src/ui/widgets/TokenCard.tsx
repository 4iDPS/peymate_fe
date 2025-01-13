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
}

function TokenCard(props: CardDetails) {
  return (
    <Slots>
      <Slots.Slot>
        <Slots.Slot.SlotMarker>
          <div className="w-10 h-10 rounded-full overflow-hidden mr-4">
            <img className="object-fit" src={props.image.url} />
          </div>
        </Slots.Slot.SlotMarker>
        <Slots.Slot.SlotContent className="flex justify-between card-main-content w-full">
          <div className="content">
            <Typography tag="p" variant={'title'} className="text-left">
              {props.content.title}
            </Typography>
            <Typography tag="p" variant={'subtitle'} className="text-left">
              {props.content.subtitle}
            </Typography>
          </div>
          <div className="text-end detail">
            <Typography tag="p" variant={'title'} className="text-right">
              {props.detail.title}
            </Typography>
            <Typography tag="p" variant={'subtitle'} className="text-right">
              {props.detail.subtitle}
            </Typography>
          </div>
        </Slots.Slot.SlotContent>
      </Slots.Slot>
    </Slots>
  );
}

export default TokenCard;
