import { useState, useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/ui/components/Button';
import TokenCard, { CardDetails } from '@/ui/widgets/TokenCard';
import TransactionHistory from '@/ui/pages/transactionHistory';
import { ArrowUp } from '@/assets/icons/ArrowUp';
import { ArrowDown } from '@/assets/icons/ArrowDown';
import Typography from '@/ui/components/Typography';
import { getBalance } from '@/lib/wallet';
import { api } from '@/api';
import { jwtDecode } from 'jwt-decode';
import { Token } from '@/lib/token';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';
import { COOKIES_KEYS } from '@/lib/cookies';
import Decimal from 'decimal.js';
import { useGlobalStore } from '@/store';

function Home() {
  const navigate = useNavigate();
  const setUser = useGlobalStore(state => state.userActions.setUser);
  const [tokenList, setTokenList] = useState<CardDetails[]>([]);
  const [cookies] = useCookies(COOKIES_KEYS);
  const jwt = useMemo(() => jwtDecode<Token>(cookies.token.data), [cookies.token.data]);

  const { data: getBalanceData } = useQuery({
    queryKey: ['wallet.ton.ballance', cookies.privateKey],
    queryFn: () => getBalance({ privateSecretKey: cookies.privateKey }),
  });

  useQuery({
    queryKey: ['user', jwt.telegramId, jwt.principal],
    queryFn: async () => {
      const response = await api.user.collection.getUser({
        telegramId: jwt.telegramId,
        principal: jwt.principal,
      });

      if ('error' in response) {
        alert(response.error?.message);
      } else {
        setUser(response.content);
      }
    },
  });

  const handleTransactionClick = (path: string) => {
    navigate({ to: path });
  };

  return (
    <main className="w-full">
      <div className="text-center">
        <div className="p-2.5 flex justify-end" onClick={() => navigate({ to: '/profile/view' })}>
          <div className="w-8 h-8">
            <img
              className="object-fit rounded-full right-0"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNIZVsVpdssb5ozIeg9zJXAl-WQb_75EcvQw&s"
            />
          </div>
        </div>
        <div>
          <Typography tag="h1" className="text-tg-title text-lg">
            Total Balance
          </Typography>
          <div className="pb-8">
            <Typography tag="span" className="text-4xl text text-tg-subtitle">
              $
            </Typography>
            <Typography tag="span" className="text-4xl text text-tg-title">
              {getBalanceData ? new Decimal(getBalanceData).toFixed(2) : ''}
            </Typography>
          </div>
        </div>
        <div className="flex justify-center">
          <Button
            onClick={() => handleTransactionClick('/send')}
            size="icon"
            className="bg-tg-button text-tg-title text-sm w-3/6 mr-1.5"
          >
            <ArrowUp />
            <Typography tag="span">Send</Typography>
          </Button>
          <Button
            onClick={() => handleTransactionClick('/receive')}
            size="icon"
            className="bg-tg-button text-tg-title text-sm w-3/6 ml-1.5"
          >
            <ArrowDown />
            <Typography tag="span">Receive</Typography>
          </Button>
        </div>
      </div>
      <div className="py-3.5 flex flex-col gap-2.5">
        {tokenList.map((t, i) => {
          return (
            <TokenCard key={i} image={t.image} content={t.content} detail={t.detail}></TokenCard>
          );
        })}
      </div>
      <TransactionHistory />
    </main>
  );
}

export default Home;
