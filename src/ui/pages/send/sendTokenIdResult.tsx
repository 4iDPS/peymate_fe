import { useLoaderData, useNavigate } from '@tanstack/react-router';

import { Slots } from '@/ui/components/Slots';
import { Button } from '@/ui/components/Button';
import CheckIcon from '@/assets/icons/CheckIcon';
import Typography from '@/ui/components/Typography';
import { InformationViewField } from '@/ui/widgets/InformationViewField';

function SendTokenIdResult() {
  const navigate = useNavigate();
  const loaderData = useLoaderData({ from: '/send_/$tokenId/result' });

  return (
    <div className="w-full flex flex-col gap-3 py-4 overflow-auto h-full">
      <div className="flex pt-16 pb-3 flex-col items-center">
        <CheckIcon />
        <Typography className="py-2" tag="h1" size="semibold">
          {loaderData.tokenId} sent!
        </Typography>
        <Typography tag="p" variant="subtitle">
          Your transaction is being processed and will be completed soon.
        </Typography>
      </div>
      <Slots>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              variant="vertical"
              className="py-3"
              heading="Recipient Address"
              description="0923nkjw45jkg1gh3k2lk543548912j"
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Send Amount"
              description={'1 ' + loaderData.tokenId}
            ></InformationViewField>
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Fee"
              description={'0.1 ' + loaderData.tokenId}
            ></InformationViewField>
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Total Amount"
              description={'1.01 ' + loaderData.tokenId}
            ></InformationViewField>
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Memo"
              description="Test"
            ></InformationViewField>
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots>
      <Slots className="w-full">
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Balance after withdraw"
              description={'8.95 ' + loaderData.tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots>
      <Button className="mt-auto mb-4" size={'icon'} onClick={() => navigate({ to: '/home' })}>
        <Typography tag="span" size="semibold">
          Done
        </Typography>
      </Button>
    </div>
  );
}

export default SendTokenIdResult;
