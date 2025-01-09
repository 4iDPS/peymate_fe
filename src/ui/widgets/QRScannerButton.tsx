import QRCode from '@/assets/icons/QRCode';
import { cn } from '@/lib/utils';
import { Button, ButtonProps } from '@/ui/components/Button';
import { openQrScanner } from '@telegram-apps/sdk-react';

const openQRCodeScanner = async () => {
  if (!openQrScanner.isAvailable()) return;

  const promise = openQrScanner({
    text: 'Scan wallet QR Code',
  });

  return promise;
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
