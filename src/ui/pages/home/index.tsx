import { Button } from '@/ui/components/Button';
// grab CANISTER_ID coming from the generated .env file
import TransactionHistory from '@/ui/pages/transactionHistory';
import { CardProps } from '@/ui/widgets/TransactionReceivedCard';
import { mockApi } from '@/api/mock/mockApi';
import { useEffect, useState } from 'react';
import TokenCard from '@/ui/widgets/TokenCard';
import { ArrowUp } from '@/assets/icons/ArrowUp';
import { ArrowDown } from '@/assets/icons/ArrowDown';

const handleTransactionResponse = (response: any[]) => {
  const transactions: CardProps[] = response.map(res => {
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
  const [tokenList, setTokenList] = useState<CardProps[]>([]);
  const balancePlaceHolder = 156;
  const getTokenList = async () => {
    try {
      const tokenResponse = await api.getTokenList();
      const tokenList: CardProps[] = handleTransactionResponse(tokenResponse?.data);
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
        <div className="text-tg-title text-lg">Total Balance</div>
        <div className="text-4xl text text-tg-title pb-8">$ {balancePlaceHolder}</div>
        <div className="flex justify-center">
          <Button size="icon" className="bg-tg-button text-tg-title text-sm w-3/6 mr-1.5">
            <ArrowUp />
            <span>Send</span>
          </Button>
          <Button size="icon" className="bg-tg-button text-tg-title text-sm w-3/6 ml-1.5">
            <ArrowDown />
            <span>Receive</span>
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
