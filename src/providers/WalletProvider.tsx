import { COOKIES_KEYS } from '@/lib/cookies';
import { getTransactionHistory } from '@/lib/wallet';
import { useQuery } from '@tanstack/react-query';
import { useCookies } from 'react-cookie';

export default function WalletProvider() {
  const [cookies] = useCookies(COOKIES_KEYS);

  const { data: transactionData } = useQuery({
    queryKey: ['wallet.ton.transactionHistory', cookies.privateKey],
    queryFn: () => getTransactionHistory({ privateSecretKey: cookies.privateKey }),
  });

  return null;
}
