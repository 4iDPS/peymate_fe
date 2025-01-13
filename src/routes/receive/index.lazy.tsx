import { createLazyFileRoute } from '@tanstack/react-router';

import Receive from '@/ui/pages/receive';
import TgBackButton from '@/ui/components/TgBackButton';

export const Route = createLazyFileRoute('/receive/')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <Receive />
      </>
    );
  },
});
