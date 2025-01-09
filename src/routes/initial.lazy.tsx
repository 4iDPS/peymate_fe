import Initial from '@/ui/pages/initial';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/initial')({
  component: Initial,
});
