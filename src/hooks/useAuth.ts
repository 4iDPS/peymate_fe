import { useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';

export default function useAuth() {
  const [cookies, setCookies] = useCookies(['token', 'isAuthenticated']);

  const lp = useLaunchParams();

  useEffect(() => {
    if (lp.startParam === 'login_success') {
      setCookies('token', lp.initData?.user?.id);
      setCookies('isAuthenticated', true);
    }
  }, [lp.startParam]);

  return {
    isAuthenticated: cookies.isAuthenticated,
  };
}
