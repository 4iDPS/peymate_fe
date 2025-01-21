import { useNavigate } from '@tanstack/react-router';
// grab CANISTER_ID coming from the generated .env file

import Decimal from 'decimal.js';
import { useCookies } from 'react-cookie';
import { useQuery } from '@tanstack/react-query';

import { getBalance } from '@/lib/wallet';
import { COOKIES_KEYS } from '@/lib/cookies';

import { Button } from '@/ui/components/Button';
import Typography from '@/ui/components/Typography';
import TransactionHistory from '@/ui/pages/transactionHistory';

import { ArrowUp } from '@/assets/icons/ArrowUp';
import { ArrowDown } from '@/assets/icons/ArrowDown';
import axios from 'axios';

function Home() {
  const navigate = useNavigate();
  const [cookies] = useCookies(COOKIES_KEYS);

  const { data: getBalanceData } = useQuery({
    queryKey: ['wallet.ton.ballance', cookies.privateKey],
    queryFn: () => getBalance({ privateSecretKey: cookies.privateKey }),
  });

  const { data: userData } = useQuery({
    queryKey: ['user', cookies.privateKey],
    queryFn: () =>
      axios.get(process.env.BE_CANISTER + '/user', {
        headers: {
          Authorization: 'Bearer ' + cookies.privateKey,
        },
      }),
  });

  const handleTransactionClick = (path: string) => {
    navigate({ to: path });
  };

  return (
    <main className="w-full">
      <div className="text-center pb-3.5">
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
      <TransactionHistory />
    </main>
  );
}

export default Home;
