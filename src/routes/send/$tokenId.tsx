import TgBackButton from '@/ui/components/TgBackButton';
import SendTokenId from '@/ui/pages/send/sendTokenId';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/send/$tokenId')({
  loader: async function loader({ params }) {
    return params;
  },
  component: () => {
    return (
      <>
        <TgBackButton />
        <SendTokenId />
      </>
    );
  },
});
