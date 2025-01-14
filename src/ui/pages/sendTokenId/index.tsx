import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLoaderData, useNavigate } from '@tanstack/react-router';

import * as yup from 'yup';
import Decimal from 'decimal.js';
import { yupResolver } from '@hookform/resolvers/yup';
import { decimalSchema } from '@/utils/schemas/form/decimalSchema';

import { Slots } from '@/ui/components/Slots';
import { Input } from '@/ui/components/Input';
import { Button } from '@/ui/components/Button';
import Typography from '@/ui/components/Typography';
import NumberInput from '@/ui/components/NumberInput';
import { FormField, FormItem, FormControl, Form } from '@/ui/components/Form';

import QRScannerButton from '@/ui/widgets/QRScannerButton';
import { textSchema } from '@/utils/schemas/form/textSchema';
import { InformationViewField } from '@/ui/widgets/InformationViewField';

const userProfileSchema = yup.object({
  walletAddress: textSchema.required().default(''),
  amount: decimalSchema.required().default(() => new Decimal(0)),
  memo: textSchema.default(''),
});

export default function SendTokenId() {
  const navigate = useNavigate();
  const loaderData = useLoaderData({ from: '/send/$tokenId' });
  const [walletAddress, setWalletAddress] = useState<string>('');

  const onQrCapture = (address: string) => {
    setWalletAddress(address);
  };

  const form = useForm({
    mode: 'onChange',
    resolver: yupResolver(userProfileSchema),
  });

  return (
    <Form {...form}>
      <div className="flex flex-col w-full pt-4 pb-8">
        <Slots className="mb-4">
          <Slots.Slot>
            <Slots.Slot.SlotContent>
              <InformationViewField
                heading="Current Balance"
                description={'10 ' + loaderData.tokenId}
              />
            </Slots.Slot.SlotContent>
          </Slots.Slot>
        </Slots>

        <Slots className="mb-auto">
          <Slots.Slot>
            <Slots.Slot.SlotContent>
              <FormField
                control={form.control}
                name="walletAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Recipient address"
                        {...field}
                        value={walletAddress}
                        disabled
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <QRScannerButton className="p-0 w-[20px] min-h-[20px]" onCapture={onQrCapture} />
            </Slots.Slot.SlotContent>
          </Slots.Slot>

          <Slots.Slot>
            <Slots.Slot.SlotContent>
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <NumberInput
                        placeholder="Send amount"
                        value={field.value}
                        onBlur={value => {
                          field.onChange(value);
                        }}
                        className="text-left"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <Typography tag="span">{loaderData.tokenId}</Typography>
            </Slots.Slot.SlotContent>
          </Slots.Slot>

          <Slots.Slot>
            <Slots.Slot.SlotContent>
              <FormField
                control={form.control}
                name="memo"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Memo (optional)" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </Slots.Slot.SlotContent>
          </Slots.Slot>
        </Slots>

        <Button
          size={'icon'}
          onClick={() => {
            navigate({
              to: '/send/$tokenId/confirm',
              params: {
                tokenId: loaderData.tokenId,
              },
            });
          }}
        >
          Continue
        </Button>
      </div>
    </Form>
  );
}
