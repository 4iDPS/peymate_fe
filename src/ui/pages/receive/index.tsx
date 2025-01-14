import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';

import { mockApi } from '@/api/mock/mockApi';

import ToLeft from '@/assets/icons/ToRight';
import Typography from '@/ui/components/Typography';
import { Slots } from '@/ui/components/Slots';

interface SendTokenCardProps {
  code: string;
  image: {
    url: string;
  };
  content: {
    title: string;
    subtitle: string;
  };
}

const handleTransactionResponse = (response: any[]) => {
  const transactions: SendTokenCardProps[] = response.map(res => {
    return {
      code: res.tokenCode,
      image: {
        url: res.icon,
      },
      content: {
        title: res.tokenName,
        subtitle: res.balance + ' ' + res.tokenCode,
      },
    };
  });

  return transactions;
};

export default function Receive() {
  const api = mockApi();
  const navigate = useNavigate();
  const [tokenList, setTokenList] = useState<SendTokenCardProps[]>([]);
  const getTokenList = async () => {
    try {
      const tokenResponse = await api.getTokenList();
      const tokenList: SendTokenCardProps[] = handleTransactionResponse(tokenResponse?.data);
      setTokenList(tokenList);
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    getTokenList();
  }, []);
  return (
    <div className="w-full">
      <Typography tag="p" variant={'title'} className="text-left p-3">
        Choose asset to receive
      </Typography>
      <Slots>
        {tokenList.map((t, i) => {
          return (
            <Slots.Slot
              key={i}
              className="cursor-pointer"
              onClick={() => navigate({ to: '/receive/$tokenId', params: { tokenId: t.code } })}
            >
              <Slots.Slot.SlotMarker>
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img className="object-fit" src={t.image.url} />
                </div>
              </Slots.Slot.SlotMarker>
              <Slots.Slot.SlotContent className="flex justify-between card-main-content items-center">
                <div className="content">
                  <Typography tag="p" variant={'title'} className="text-left">
                    {t.content.title}
                  </Typography>
                  <Typography tag="p" variant={'subtitle'} className="text-left">
                    {t.content.subtitle}
                  </Typography>
                </div>
                <ToLeft />
              </Slots.Slot.SlotContent>
            </Slots.Slot>
          );
        })}
      </Slots>
    </div>
  );
}
