import { Button } from '@/ui/components/Button';
// grab CANISTER_ID coming from the generated .env file
import TransactionHistory from '@/ui/pages/transactionHistory';
import { mockApi } from '@/api/mock/mockApi';
import { useEffect, useState } from 'react';
import TokenCard, { CardDetails } from '@/ui/widgets/TokenCard';
import { ArrowUp } from '@/assets/icons/ArrowUp';
import { ArrowDown } from '@/assets/icons/ArrowDown';
import Typography from '@/ui/components/Typography';

const handleTransactionResponse = (response: any[]) => {
  const transactions = response.map(res => {
    return {
      image: {
        url: 'https://cdn.shopify.com/s/files/1/0484/0009/t/68/assets/puppy-1679276175142.webp?v=1679276177',
        className: 'size-12',
      },
      content: {
        title: res.currName,
        subtitle: res.currCode,
      },
      detail: {
        title: res.balance,
        subtitle: res.balanceInUSD,
      },
    };
  });

  return transactions;
};

function Home() {
  const api = mockApi();
  const [tokenList, setTokenList] = useState<CardDetails[]>([]);
  const balancePlaceHolder = 156;
  const getTokenList = async () => {
    try {
      const tokenResponse = await api.getTokenList();
      const tokenList: CardDetails[] = handleTransactionResponse(tokenResponse?.data);
      setTokenList(tokenList);
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    getTokenList();
  }, []);

  return (
    <main className="w-full">
      <div className="text-center">
        <div className="p-2.5 flex justify-end">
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
              {balancePlaceHolder}
            </Typography>
          </div>
        </div>
        <div className="flex justify-center">
          <Button size="icon" className="bg-tg-button text-tg-title text-sm w-3/6 mr-1.5">
            <ArrowUp />
            <Typography tag="span">Send</Typography>
          </Button>
          <Button size="icon" className="bg-tg-button text-tg-title text-sm w-3/6 ml-1.5">
            <ArrowDown />
            <Typography tag="span">Receive</Typography>
          </Button>
        </div>
      </div>
      <div className="py-2.5">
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
