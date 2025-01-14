import { cn } from '@/lib/utils';
import { qrScanner } from '@telegram-apps/sdk-react';

import { Button, ButtonProps } from '@/ui/components/Button';

import QRCode from '@/assets/icons/QRCode';

const openQRCodeScanner = async () => {
  if (!qrScanner.open.isAvailable()) return;
  let qrCode = null;
  await qrScanner.open({
    text: 'Scan wallet QR Code',
    onCaptured(qr: string) {
      qrScanner.close();
      qrCode = qr;
    },
  });
  return qrCode;
};

interface QRScannerButtonProps extends Omit<ButtonProps, 'onClick'> {
  onCapture?: (qrCode: string) => void;
}

export default function QRScannerButton({ onCapture, className, ...rest }: QRScannerButtonProps) {
  const handleClick = async () => {
    const res = await openQRCodeScanner();
    if (!res) return;
    onCapture?.(res);
  };

  return (
    <Button
      className={cn('flex flex-row gap-4 text-tg-button-text bg-transparent', className)}
      variant={'secondary'}
      {...rest}
      onClick={handleClick}
    >
      <QRCode />
    </Button>
  );
}
