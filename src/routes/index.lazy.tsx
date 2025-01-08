import { createLazyFileRoute } from '@tanstack/react-router';
import LoadingScreen from '@/pages/loading-screen';

export const Route = createLazyFileRoute('/')({
  component: LoadingScreen,
});
