import { Cookies } from 'react-cookie';
import { CookieKeys } from '@/lib/cookies';

export const getTokenFromCookies = () => {
  const cookies = new Cookies();
  const token = (key: CookieKeys) => cookies.get(key);

  return token(CookieKeys.token);
};
