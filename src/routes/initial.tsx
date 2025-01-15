import Initial from '@/ui/pages/initial';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/initial')({
  component: Initial,
});
