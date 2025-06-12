import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { Transaction } from '@ton/ton';

import { format } from 'date-fns';

import { COOKIES_KEYS } from '@/lib/cookies';
import { formatBigIntToDecimal, getTransactionHistory } from '@/lib/wallet';

import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';
import TransactionCard, { TransactionCardProps } from '@/ui/widgets/TransactionCard';

import CopyAction from '@/assets/icons/CopyAction';

const handleTransactionResponse = (response: Transaction[]): TransactionCardProps[] => {
  const transactions = response.map(tx => {
    const inMsg = tx.inMessage;
    const outMsgs = tx.outMessages ?? [];

    if (inMsg?.info.type === 'internal') {
      const timestamp = tx.now * 1000; // Convert to milliseconds
      const value = inMsg?.info.type === 'internal' ? inMsg.info.value.coins : BigInt(0);

      let comment = '';
      const originalBody = inMsg?.body.beginParse();
      const body = originalBody.clone();
      if (body.remainingBits >= 32 && body.loadUint(32) === 0) {
        try {
          comment = body.loadStringTail();
        } catch (e) {
          comment = `Received from ${inMsg?.info.src?.toString()}`;
          console.error(e);
        }
      }

      return {
        content: {
          subtitle: format(new Date(timestamp), 'yyyy/MM/dd hh:mm:ss a'),
        },
        detail: {
          title: formatBigIntToDecimal(value, 9),
          subtitle: comment,
        },
        hash: tx.hash().toString('hex'),
        isReceived: true,
      };
    } else if (outMsgs.size > 0) {
      const timestamp = tx.now * 1000; // Convert to milliseconds
      const value = (outMsgs.get(0)?.info as any).value.coins ?? BigInt(0);

      let comment = '';
      const originalBody = outMsgs.get(0)?.body.beginParse();
      const body = originalBody?.clone();
      if (body && body.remainingBits >= 32 && body.loadUint(32) === 0) {
        try {
          comment = body.loadStringTail();
        } catch (e) {
          comment = `Sent to ${outMsgs.get(0)?.info.dest?.toString()}`;
          console.error(e);
        }
      }

      return {
        content: {
          subtitle: format(new Date(timestamp), 'yyyy/MM/dd hh:mm:ss a'),
        },
        detail: {
          title: formatBigIntToDecimal(value, 9),
          subtitle: comment,
        },
        hash: tx.hash().toString('hex'),
        isReceived: false,
      };
    }

    return null;
  });

  return transactions.filter(tx => tx !== null);
};

function TransactionHistory() {
  const navigate = useNavigate();
  const router = useRouterState();
  const [cookies] = useCookies(COOKIES_KEYS);
  const [isFullView, setIsFullView] = useState<boolean>(false);

  const { data: getTransactionsData } = useQuery({
    queryKey: ['wallet.ton.getTransactions', cookies.privateKey],
    retry: true,
    queryFn: async () => {
      const data = await getTransactionHistory({ privateSecretKey: cookies.privateKey });
      const transactions = handleTransactionResponse(data);
      return transactions;
    },
  });

  const copyAddress = (value: string) => {
    navigator.clipboard.writeText(value);

    alert('Copied address: ' + value);
  };

  const handleNextClick = () => {
    navigate({ to: '/transactionHistory' });
  };

  useEffect(() => {
    setIsFullView(router.location.pathname === '/transactionHistory' ? true : false);
  }, [router]);

  return (
    <div className={`bg-tg-background absolute right-0 left-0 w-full rounded-xl`}>
      <div className="py-2.5 px-4 sticky top-0 flex justify-between bg-tg-background rounded-t-xl">
        <Typography tag="p" variant={'subtitle'} className="uppercase">
          Transaction History
        </Typography>
        {!isFullView && (
          <Typography tag="span" className="text-blue" onClick={handleNextClick}>
            See All
          </Typography>
        )}
      </div>
      {Boolean(getTransactionsData?.length) && (
        <Slots className="overflow-scroll">
          {getTransactionsData?.map((t, i) => {
            return (
              <TransactionCard key={i} {...t}>
                {isFullView && (
                  <Typography
                    tag="span"
                    variant={'subtitle'}
                    id={`address-${i}`}
                    onClick={() => copyAddress(t.hash || '')}
                    className="w-3/6 flex items-center justify-between text-tg-subtitle text-base cursor-pointer"
                  >
                    <span className="w-11/12 text-ellipsis overflow-hidden">{t?.hash}</span>
                    <CopyAction />
                  </Typography>
                )}
              </TransactionCard>
            );
          })}
        </Slots>
      )}
    </div>
  );
}

export default TransactionHistory;
