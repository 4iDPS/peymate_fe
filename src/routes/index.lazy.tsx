import { createLazyFileRoute } from '@tanstack/react-router';
import Initial from '@/ui/pages/initial';

export const Route = createLazyFileRoute('/')({
  component: Initial,
});
