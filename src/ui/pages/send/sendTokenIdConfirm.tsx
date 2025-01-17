import { useNavigate, useParams } from '@tanstack/react-router';

import { Button } from '@/ui/components/Button';
import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';
import { InformationViewField } from '@/ui/widgets/InformationViewField';
import { useFormContext } from 'react-hook-form';
import { SendTokenFormValues } from '@/ui/pages/send/sendTokenId';
import Decimal from 'decimal.js';

function SendTokenIdConfirm() {
  const navigate = useNavigate();
  const params = useParams({ from: '/send/$tokenId/confirm' });
  const form = useFormContext<SendTokenFormValues>();

  const tokenId = params.tokenId;
  const grossAmount = form.getValues('amount');
  const fee = new Decimal(0.01);
  const netAmount = grossAmount.minus(fee);

  const handleSendTransaction = () => {
    navigate({
      to: '/send/$tokenId/result',
      params: {
        tokenId,
      },
    });
  };

  return (
    <div className="w-full flex flex-col gap-3 overflow-auto py-4">
      <Typography className="pt-5 pb-5 text-center" tag="h1" size="semibold">
        Confirm your transaction
      </Typography>
      <Slots>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              variant="vertical"
              className="py-3"
              heading="Recipient Address"
              description={form.getValues('walletAddress')}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Send Amount"
              description={grossAmount.toFixed(2) + ' ' + tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Fee"
              description={fee.toFixed(2) + ' ' + tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Total Amount"
              description={netAmount.toFixed(2) + ' ' + tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Memo"
              description={form.getValues('memo')}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots>
      {/* <Slots className="w-full">
        <Slots.Slot>
          <Slots.Slot.SlotContent>
            <InformationViewField
              className="py-3"
              heading="Balance after withdraw"
              description={'8.95 ' + loaderData.tokenId}
            />
          </Slots.Slot.SlotContent>
        </Slots.Slot>
      </Slots> */}
      <Button className="mt-auto mb-4" size={'icon'} onClick={handleSendTransaction}>
        <Typography tag="span" size="semibold">
          Confirm and send
        </Typography>
      </Button>
    </div>
  );
}

export default SendTokenIdConfirm;
