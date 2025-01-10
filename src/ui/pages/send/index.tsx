import React from 'react';
import { useEffect, useState } from 'react';
import { mockApi } from '@/api/mock/mockApi';
import { Card, CardIcon, CardBody, Detail } from '@/ui/components/Card';
import ToRight from '@/assets/icons/ToRight';
import Typography from '@/ui/components/Typography';
import { useNavigate } from '@tanstack/react-router';

interface SendTokenCardProps {
  code: string;
  image: {
    url: string;
  };
  content: Detail;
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

export default function Send() {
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
      <Typography tag="p" variant={'title'} className="text-left py-3">
        Choose asset to send
      </Typography>
      <div className="rounded-2xl bg-tg-background">
        {tokenList.map(t => {
          return (
            <Card onClick={() => navigate({ to: '/send/$tokenId', params: { tokenId: t.code } })}>
              <CardIcon className="w-12 h-12">
                <img className="object-fit rounded-full" src={t.image.url} />
              </CardIcon>
              <CardBody className="flex justify-between card-main-content items-center">
                <div className="content">
                  <Typography tag="p" variant={'title'} className="text-left">
                    {t.content.title}
                  </Typography>
                  <Typography tag="p" variant={'subtitle'} className="text-left">
                    {t.content.subtitle}
                  </Typography>
                </div>
                <ToRight />
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
