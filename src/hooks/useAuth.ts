import { COOKIES_KEYS } from '@/lib/cookies';
import { getWalletFromPrivateKey } from '@/lib/wallet';
import { useGlobalStore } from '@/store';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';

export default function useAuth() {
  const [cookies] = useCookies(COOKIES_KEYS);
  const updateWallet = useGlobalStore(state => state.updateWallet);

  useEffect(() => {
    if (cookies.privateKey) {
      getWalletFromPrivateKey(cookies.privateKey).then(wallet => {
        const walletAddress = wallet.address.toString();
        updateWallet({ address: walletAddress });
      });
    }
  }, [cookies.privateKey]);

  return {
    isAuthenticated: cookies.isAuthenticated,
  };
}
