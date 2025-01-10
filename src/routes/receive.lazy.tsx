import Receive from '@/ui/pages/receive';
import TgBackButton from '@/ui/components/TgBackButton';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/receive')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <Receive />
      </>
    );
  },
});
