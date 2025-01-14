import Initial from '@/ui/pages/initial';
import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/initial')({
  beforeLoad: ({ context }) => {
    if (context.isAuthenticated) {
      throw redirect({ to: '/home' });
    }
  },
  component: Initial,
});
