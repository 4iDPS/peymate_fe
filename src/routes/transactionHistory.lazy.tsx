import TransactionHistory from '@/ui/pages/transactionHistory';
import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/transactionHistory')({
  component: TransactionHistory,
});
