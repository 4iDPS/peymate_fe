import { useEffect, useState } from 'react';
import { useNavigate, useRouterState } from '@tanstack/react-router';

import { mockApi } from '@/api/mock/mockApi';

import TransactionSent from '@/ui/widgets/TransactionSentCard';
import TransactionReceived, { CardDetails } from '@/ui/widgets/TransactionReceivedCard';
import Typography from '@/ui/components/Typography';
import { format } from 'date-fns';

const handleTransactionResponse = (response: any[]) => {
  const transactions: CardDetails[] = response.map(res => {
    return {
      image: {
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNIZVsVpdssb5ozIeg9zJXAl-WQb_75EcvQw&s',
      },
      content: {
        title: res.name,
        subtitle: format(new Date(res.date), 'yyyy/MM/dd hh:mm:ss a'),
      },
      detail: {
        title: res.amount,
        subtitle: res.isReceived ? 'Received' : 'Sent',
      },
    };
  });

  return transactions;
};

function TransactionHistory() {
  const api = mockApi();
  const navigate = useNavigate();
  const router = useRouterState();
  const [isFullView, setIsFullView] = useState<boolean>(false);
  const [transactions, setTransactions] = useState<CardDetails[]>([]);

  const getTransactions = async () => {
    try {
      const transactionResponse = await api.getTransactions();
      const transactions: CardDetails[] = handleTransactionResponse(transactionResponse?.data);
      setTransactions(transactions);
    } catch (error) {
      console.log('error', error);
    }
  };

  const copyAddress = (value: string) => {
    navigator.clipboard.writeText(value);

    alert('Copied the text: ' + value);
  };

  const handleNextClick = () => {
    navigate({ to: '/transactionHistory' });
  };

  useEffect(() => {
    getTransactions();
  }, []);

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
      <div className="overflow-scroll">
        {transactions.map((t, i) => {
          return t.detail.subtitle === 'Received' ? (
            <TransactionReceived key={i} image={t.image} content={t.content} detail={t.detail}>
              {isFullView && (
                <Typography
                  tag="span"
                  variant={'subtitle'}
                  id={`address-${i}`}
                  onClick={() => copyAddress('123456789')}
                >
                  123456789
                </Typography>
              )}
            </TransactionReceived>
          ) : (
            <TransactionSent key={i} image={t.image} content={t.content} detail={t.detail}>
              {isFullView && (
                <Typography
                  tag="span"
                  variant={'subtitle'}
                  id={`address-${i}`}
                  onClick={() => copyAddress('123456789')}
                >
                  123456789
                </Typography>
              )}
            </TransactionSent>
          );
        })}
      </div>
    </div>
  );
}

export default TransactionHistory;
