import { useEffect, useState } from 'react';
import { useNavigate, useRouterState } from '@tanstack/react-router';

import { mockApi } from '@/api/mock/mockApi';

import { CardDetails } from '@/ui/components/Card';
import TransactionSent from '@/ui/widgets/TransactionSentCard';
import TransactionReceived from '@/ui/widgets/TransactionReceivedCard';

const handleTransactionResponse = (response: any[]) => {
  const transactions: CardDetails[] = response.map(res => {
    return {
      image: {
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNIZVsVpdssb5ozIeg9zJXAl-WQb_75EcvQw&s',
      },
      content: {
        title: res.name,
        subtitle: res.date,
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
    router.location.pathname === '/transactionHistory' ? setIsFullView(true) : setIsFullView(false);
  }, [router]);

  return (
    <div className={`bg-tg-background absolute right-0 left-0 w-full rounded-xl`}>
      <div className="text-tg-subtitle py-2.5 px-4 sticky top-0 flex justify-between">
        <div>Transaction History</div>
        {!isFullView && (
          <span className="text-blue" onClick={handleNextClick}>
            See All
          </span>
        )}
      </div>
      <div className="overflow-scroll">
        {transactions.map((t, i) => {
          return t.detail.subtitle === 'Received' ? (
            <TransactionReceived key={i} image={t.image} content={t.content} detail={t.detail}>
              {isFullView && (
                <span
                  id={`address-${i}`}
                  onClick={e => copyAddress('123456789')}
                  className="text-tg-subtitle text-base"
                >
                  123456789
                </span>
              )}
            </TransactionReceived>
          ) : (
            <TransactionSent key={i} image={t.image} content={t.content} detail={t.detail}>
              {isFullView && (
                <span
                  id={`address-${i}`}
                  onClick={e => copyAddress('123456789')}
                  className="text-tg-subtitle text-base"
                >
                  123456789
                </span>
              )}
            </TransactionSent>
          );
        })}
      </div>
    </div>
  );
}

export default TransactionHistory;
