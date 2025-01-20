import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useRouterState } from '@tanstack/react-router';

import { format } from 'date-fns';

import { COOKIES_KEYS } from '@/lib/cookies';
import { formatBigIntToDecimal, getTransactionHistory } from '@/lib/wallet';

import { Slots } from '@/ui/components/Slots';
import Typography from '@/ui/components/Typography';
import TransactionCard, { TransactionCardProps } from '@/ui/widgets/TransactionCard';

import CopyAction from '@/assets/icons/CopyAction';

const handleTransactionResponse = (response: any[]) => {
  let transactions: TransactionCardProps[] = [];
  transactions = response.map(res => {
    const isSent =
      res.out_msgs.length > 0 && res.out_msgs[0].source === res.address.account_address;
    return {
      content: {
        subtitle: format(new Date(res.utime * 1000), 'yyyy/MM/dd hh:mm:ss a'),
      },
      detail: {
        title: isSent
          ? formatBigIntToDecimal(BigInt(res.out_msgs[0].value), 9)
          : formatBigIntToDecimal(BigInt(res.in_msg.value), 9),
        subtitle: isSent ? 'Sent' : 'Received',
      },
      hash: res.in_msg.body_hash,
      isReceived: !isSent,
    };
  });

  return transactions;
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
      const transactions = handleTransactionResponse(await data.result);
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
          Transaction History Test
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
              <TransactionCard
                key={i}
                content={t.content}
                detail={t.detail}
                isReceived={t.isReceived}
              >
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
