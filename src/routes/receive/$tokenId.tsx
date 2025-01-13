import { createFileRoute } from '@tanstack/react-router';

import TgBackButton from '@/ui/components/TgBackButton';
import ReceiveTokenId from '@/ui/pages/receive/receiveTokenId';

export const Route = createFileRoute('/receive/$tokenId')({
  loader: async function loader({ params }) {
    return params;
  },
  component: () => {
    return (
      <>
        <TgBackButton />
        <ReceiveTokenId />
      </>
    );
  },
});
