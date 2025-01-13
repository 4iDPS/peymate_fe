import { createLazyFileRoute } from '@tanstack/react-router';
import TgBackButton from '@/ui/components/TgBackButton';
import UserProfileEdit from '@/ui/pages/profile/edit';

export const Route = createLazyFileRoute('/profile/edit')({
  component: () => {
    return (
      <>
        <TgBackButton />
        <UserProfileEdit />
      </>
    );
  },
});
