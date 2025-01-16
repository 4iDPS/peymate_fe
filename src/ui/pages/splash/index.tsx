import PeymateLogo from '@/assets/icons/PeymateLogo';
import { useNavigate } from '@tanstack/react-router';
import { useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import axios from 'axios';
import { CookieKeys, COOKIES_KEYS } from '@/lib/cookies';

const getAccountWithoutJWT = async ({
  activationCode,
  telegramId,
  principal,
}: {
  activationCode?: string | null;
  telegramId: string;
  principal: string;
}) => {
  const response = await axios.post(process.env.BE_CANISTER + '/auth/getAccount', {
    telegramId,
    activationCode,
    principal,
  });

  console.log({
    telegramId,
    activationCode,
    principal,
  });

  const data = response.data;

  console.log({ data });

  return data;
};

export default function Splash() {
  const navigate = useNavigate();
  const [cookies, setCookies] = useCookies(COOKIES_KEYS);
  const lp = useLaunchParams();

  useEffect(() => {
    console.log(lp);

    const startParam = lp.startParam;

    // CONDITION: if the app is launched from a directLink with a startParam='<activiationCode>_<principal>'
    if (startParam) {
      const [activationCode, principal] = startParam.split('_');
      const telegramId = lp.initData?.user?.id;

      if (!telegramId) return;

      console.log('activationCode', activationCode);

      // call get-account-without-jwt
      getAccountWithoutJWT({
        activationCode: activationCode === 'null' ? null : activationCode,
        principal,
        telegramId: telegramId.toString(),
      }).then(res => {
        const ok = res.ok;
        if (!ok) {
          alert(res.message);

          navigate({ to: '/initial' });

          return;
        }

        setCookies(CookieKeys.token, res.data.accessToken);
        setCookies(CookieKeys.privateKey, res.data.privateKey);
        setCookies(CookieKeys.isAuthenticated, true);

        navigate({ to: '/home' });
        return;
      });
    } else {
      // CONDITION: if the app is normally launched

      // Check if the user is already previously authenticated
      // and if so then we go to the home page
      if (cookies.isAuthenticated) {
        navigate({ to: '/home' });
        return;
      }

      // IF NOT then we go to the initial page
      if (lp.startParam === undefined) {
        navigate({ to: '/initial' });
      }
    }
  }, [cookies, lp.startParam]);

  return (
    <div className="flex justify-center items-center h-full w-full">
      <PeymateLogo />
    </div>
  );
}
