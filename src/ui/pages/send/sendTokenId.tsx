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
import { FormField, FormItem, FormControl, Form, FormMessage } from '@/ui/components/Form';

import QRScannerButton from '@/ui/widgets/QRScannerButton';
import { textSchema } from '@/utils/schemas/form/textSchema';
import { InformationViewField } from '@/ui/widgets/InformationViewField';
import { useQuery } from '@tanstack/react-query';
import { useCookies } from 'react-cookie';
import { COOKIES_KEYS } from '@/lib/cookies';
import { estimateFee, getBalance } from '@/lib/wallet';

const sendTokenSchema = yup.object({
  walletAddress: textSchema.required('Required input').default(''),
  amount: decimalSchema
    .required()
    .default(() => new Decimal(0))
    .test('is-not-zero', 'Amount cannot be 0', val => {
      if (val.eq(0)) {
        return false;
      }

      return true;
    }),
  memo: textSchema.default(''),
  fee: decimalSchema.default(() => new Decimal(0)),
});

export type SendTokenFormValues = yup.InferType<typeof sendTokenSchema>;

export default function SendTokenId({ renderProps }: { renderProps: JSX.Element }) {
  const navigate = useNavigate();
  const loaderData = useLoaderData({ from: '/send/$tokenId' });
  const [cookies] = useCookies(COOKIES_KEYS);

  const { data: getBalanceData } = useQuery({
    queryKey: ['wallet.ton.ballance', cookies.privateKey],
    queryFn: () => getBalance({ privateSecretKey: cookies.privateKey }),
  });

  const form = useForm<SendTokenFormValues>({
    mode: 'onChange',
    defaultValues: sendTokenSchema.getDefault(),
    resolver: yupResolver(sendTokenSchema),
  });

  const sanitizeWalletAddress = (input: string) => {
    // Regular expression to match everything up to and including the last special character except '-' and '_'
    const regex = /.*[^a-zA-Z0-9-_]/;
    return input.replace(regex, '');
  };

  const onQrCapture = async (address: string) => {
    const TonWeb = await import('tonweb');
    const sanitizedAddress = sanitizeWalletAddress(address);
    if (!TonWeb.default.Address.isValid(sanitizedAddress)) {
      alert('Invalid address ' + sanitizedAddress);
      return;
    }
    form.setValue('walletAddress', sanitizedAddress);
  };

  // trigger form.handleSubmit() to do form validation
  const handleSubmit = form.handleSubmit(async data => {
    const fee = await estimateFee({
      privateSecretKey: cookies.privateKey,
      toAddress: data.walletAddress,
      amount: data.amount.toString(),
    });

    form.setValue('fee', new Decimal(fee));

    // this will open the confirmation page
    navigate({
      to: '/send/$tokenId/confirm',
      params: {
        tokenId: loaderData.tokenId,
      },
    });
  });

  return (
    <Form {...form}>
      <div className="flex flex-col w-full pt-4 pb-8">
        <Slots className="mb-4">
          <Slots.Slot>
            <Slots.Slot.SlotContent>
              <InformationViewField
                heading="Current Balance"
                description={
                  (getBalanceData ? new Decimal(getBalanceData).toFixed(2) : '0.00') +
                  ' ' +
                  loaderData.tokenId
                }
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
                      <Input placeholder="Recipient address" {...field} />
                    </FormControl>
                    <FormMessage />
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
                          const currentBalance = getBalanceData
                            ? new Decimal(getBalanceData)
                            : new Decimal(0);

                          if (value.greaterThan(currentBalance)) {
                            field.onChange(currentBalance);
                            return;
                          }

                          field.onChange(value);
                        }}
                        decimalsLimit={9}
                        className="text-left"
                      />
                    </FormControl>
                    <FormMessage />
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

        <Button size={'icon'} onClick={handleSubmit} disabled={form.formState.isSubmitting}>
          Continue
        </Button>
      </div>

      {renderProps}
    </Form>
  );
}
