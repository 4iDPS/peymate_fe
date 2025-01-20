import { createFileRoute } from '@tanstack/react-router';

import SendTokenIdConfirm from '@/ui/pages/send/sendTokenIdConfirm';

export const Route = createFileRoute('/send/$tokenId/confirm')({
  component: () => {
    return (
      <>
        <SendTokenIdConfirm />
      </>
    );
  },
});
