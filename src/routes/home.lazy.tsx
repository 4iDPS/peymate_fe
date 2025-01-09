import TgBackButton from '@/ui/components/TgBackButton';
import HomePage from '@/ui/pages/home';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/home')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <HomePage />
      </>
    );
  },
});
