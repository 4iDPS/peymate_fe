import { useEffect } from 'react';
import { useLoaderData } from '@tanstack/react-router';

import QrCodeWithLogo from 'qrcode-with-logos';

import { Button } from '@/ui/components/Button';
import Typography from '@/ui/components/Typography';

function ReceiveTokenId() {
  const loaderData = useLoaderData({ from: '/receive/$tokenId' });
  const tokenList: any = {
    TON: {
      name: 'Toncoin',
      icon: 'https://pbs.twimg.com/profile_images/1602985148219260928/VC-Mraev_400x400.jpg',
    },
    USDC: {
      name: 'USDC',
      icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBMfDxr1PrxlKVnOBktTGlNgXSVYUT0LB7Q&s',
    },
    BTC: {
      name: 'Bitcoin',
      icon: 'https://thumbs.dreamstime.com/b/white-bitcoin-sign-icon-black-background-crypto-currency-symbol-vector-illustration-102991544.jpg',
    },
  };
  const generateQr = (token: string, walletAddress: string) => {
    const qrcode = new QrCodeWithLogo({
      canvas: document.getElementById('canvas') as HTMLCanvasElement,
      content: walletAddress,
      width: 250,
      logo: {
        src: tokenList[token].icon,
      },
    });
    qrcode.getCanvas();
  };
  useEffect(() => {
    generateQr(loaderData.tokenId, '7654mn23456lknAks345661');
  }, [loaderData]);

  const copyAddress = (value: string) => {
    navigator.clipboard.writeText(value);

    alert('Copied address: ' + value);
  };

  return (
    <div className="w-full h-fit py-4 overflow-auto h-full">
      <div className="py-10">
        <Typography tag="h1" variant={'title'}>
          Your {tokenList[loaderData.tokenId].name} Address
        </Typography>
        <Typography tag="p" variant={'subtitle'}>
          Send only{' '}
          <Typography tag="span">
            {tokenList[loaderData.tokenId].name} ({loaderData.tokenId})
          </Typography>{' '}
          to this address.
        </Typography>
        <Typography tag="p" variant={'subtitle'}>
          Sending other assets, such as jettons or NFTs will result in permanent loss.
        </Typography>
      </div>
      <div className="flex flex-col items-center">
        <div>
          <div className="bg-tg-background max-w-66 p-5 mb-3 rounded-2xl">
            <canvas id="canvas" className="mx-auto my-3"></canvas>
            <Typography tag="p" variant={'subtitle'}>
              Scan QR with camera to send {loaderData.tokenId} to your wallet.
            </Typography>
          </div>
          <div
            onClick={() => copyAddress('7654mn23456lknAks345661')}
            className="bg-tg-background p-5 rounded-2xl"
          >
            <Typography tag="p" variant={'subtitle'}>
              Your {loaderData.tokenId} address.
            </Typography>
            <Typography tag="p" variant={'title'}>
              7654mn23456lknAks345661
            </Typography>
            <Button className="mb-4">Copy Address</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReceiveTokenId;
