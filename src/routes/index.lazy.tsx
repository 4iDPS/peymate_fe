import { createLazyFileRoute } from '@tanstack/react-router';
import MaintainMode from '@/ui/pages/maintainMode';

export const Route = createLazyFileRoute('/')({
  component: MaintainMode,
});
