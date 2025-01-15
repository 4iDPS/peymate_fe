import { useLoaderData, useNavigate } from '@tanstack/react-router';

import { Button } from '@/ui/components/Button';
import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';
import { InformationViewField } from '@/ui/widgets/InformationViewField';

function SendTokenIdConfirm() {
  const navigate = useNavigate();
  const loaderData = useLoaderData({ from: '/send_/$tokenId/confirm' });
  return (
    <div className="w-full flex flex-col gap-3 overflow-auto py-4">
      <Typography className="pt-10 pb-5 text-center" tag="h1" size="semibold">
        Confirm your transaction
      </Typography>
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
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Fee"
              description={'0.1 ' + loaderData.tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Total Amount"
              description={'1.01 ' + loaderData.tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField className="py-3" heading="Memo" description="Test" />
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
      <Button
        className="mt-auto mb-4"
        size={'icon'}
        onClick={() => {
          navigate({
            from: '/send/$tokenId/confirm',
            to: '/send/$tokenId/result',
            params: {
              tokenId: loaderData.tokenId,
            },
          });
        }}
      >
        <Typography tag="span" size="semibold">
          Confirm and send
        </Typography>
      </Button>
    </div>
  );
}

export default SendTokenIdConfirm;
