import { useNavigate } from '@tanstack/react-router';

import ToLeft from '@/assets/icons/ToRight';
import Typography from '@/ui/components/Typography';
import { Slots } from '@/ui/components/Slots';

const tonIcon = 'https://pbs.twimg.com/profile_images/1602985148219260928/VC-Mraev_400x400.jpg';

export default function Receive() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <Typography tag="p" variant={'title'} className="text-left p-3">
        Choose asset to receive
      </Typography>
      <Slots>
        <Slots.Slot
          className="cursor-pointer py-3"
          onClick={() => navigate({ to: '/receive/$tokenId', params: { tokenId: 'TON' } })}
        >
          <Slots.Slot.SlotMarker>
            <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
              <img className="object-fit" src={tonIcon} />
            </div>
          </Slots.Slot.SlotMarker>
          <Slots.Slot.SlotContent className="flex justify-between card-main-content items-center">
            <div className="content">
              <Typography tag="p" variant={'title'} className="text-left">
                Toncoin
              </Typography>
            </div>
            <ToLeft />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots>
    </div>
  );
}
