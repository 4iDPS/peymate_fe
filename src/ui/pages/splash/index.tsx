import PeymateLogo from '@/assets/icons/PeymateLogo';
import { useNavigate } from '@tanstack/react-router';
import { useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { COOKIES_KEYS } from '@/lib/cookies';
import { getPastebinContent } from '@/utils/pastebin';
import { Identity } from '@dfinity/agent';
import createActor from '@/agent';

export default function Splash() {
  const navigate = useNavigate();
  const [cookies, setCookies] = useCookies(COOKIES_KEYS);
  const lp = useLaunchParams();

  useEffect(() => {
    console.log(lp);

    const startParam = lp.startParam;

    // CONDITION: if the app is launched from a directLink with a startParam='<activiationCode>_<principal>'
    if (startParam) {
      const encodedPasteBinUrl = startParam;
      const pasteBinURL = decodeURIComponent(encodedPasteBinUrl);

      getPastebinContent(pasteBinURL).then(async content => {
        const identity: Identity = JSON.parse(content);
        console.log({ identity });

        const actor = createActor({ identity });

        const isUserExist = await actor.isUserExist(identity);

        console.log({ isUserExist });

        if (isUserExist) {
          navigate({ to: '/home' });
        } else {
          navigate({ to: '/initial' });
        }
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
