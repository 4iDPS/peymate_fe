import { COOKIES_KEYS } from '@/lib/cookies';
import { useCookies } from 'react-cookie';

export default function useAuth() {
  const [cookies] = useCookies(COOKIES_KEYS);

  return {
    isAuthenticated: cookies.isAuthenticated,
  };
}
