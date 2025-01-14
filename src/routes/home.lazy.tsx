import HomePage from '@/ui/pages/home';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/home')({
  component: () => {
    return (
      <>
        <HomePage />
      </>
    );
  },
});
