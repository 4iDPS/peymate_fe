import { createFileRoute } from '@tanstack/react-router';

import TgBackButton from '@/ui/components/TgBackButton';
import SendTokenIdConfirm from '@/ui/pages/send/sendTokenIdConfirm';

export const Route = createFileRoute('/send_/$tokenId/confirm')({
  loader: async function loader({ params }) {
    return params;
  },
  component: () => {
    return (
      <>
        <TgBackButton />
        <SendTokenIdConfirm />
      </>
    );
  },
});
