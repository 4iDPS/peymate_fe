import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/ui/components/Button';
import { Slots } from '@/ui/components/Slots';
import { InformationViewField } from '@/ui/widgets/InformationViewField';
import Typography from '@/ui/components/Typography';

export default function UserProfileView() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-4">
      <div className="p-4 w-full">
        <Typography tag="h2" size="semibold" className="text-left">
          User profile
        </Typography>
      </div>
      <Slots>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              heading="Internet Identity"
              description="asdfasdf234asdf2adfasdfs"
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField heading="User name" description="Bruce Wayne" />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField heading="User email" description="bruce@peymate.com" />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots>
      <Button onClick={() => navigate({ to: '/profile/edit' })} className="mt-auto mb-4">
        <Typography tag="span" size="semibold">
          Edit
        </Typography>
      </Button>
    </div>
  );
}
