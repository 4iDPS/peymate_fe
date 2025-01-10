import { createLazyFileRoute } from '@tanstack/react-router';
import Splash from '@/ui/pages/splash';

export const Route = createLazyFileRoute('/')({
  component: Splash,
});
