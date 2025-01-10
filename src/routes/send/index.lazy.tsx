import Send from '@/ui/pages/send';
import TgBackButton from '@/ui/components/TgBackButton';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/send/')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <Send />
      </>
    );
  },
});
