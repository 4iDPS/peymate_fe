import { createLazyFileRoute } from '@tanstack/react-router';
import TgBackButton from '@/ui/components/TgBackButton';
import UserProfileView from '@/ui/pages/profile/view';

export const Route = createLazyFileRoute('/profile/view')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <UserProfileView />
      </>
    );
  },
});
