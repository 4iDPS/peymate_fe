import { COOKIES_KEYS } from '@/lib/cookies';
import { getWalletFromPrivateKey } from '@/lib/wallet';
import { useQuery } from '@tanstack/react-query';
import { useCookies } from 'react-cookie';

export default function WalletProvider() {
  const [cookies] = useCookies(COOKIES_KEYS);

  const { data } = useQuery({
    queryKey: ['wallet.ton.transactionHistory', cookies.privateKey],
    queryFn: () => getWalletFromPrivateKey(cookies.privateKey),
  });

  return null;
}
