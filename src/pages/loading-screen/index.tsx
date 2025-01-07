const II_WEB_PROXY = 'http://localhost:3000';
import { useNavigate } from '@tanstack/react-router';
import { openLink, useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';

export default function LoadingScreen() {
  const lp = useLaunchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (lp.startParam === 'login_success') {
      navigate({ to: '/' });
    } else {
      openLink(II_WEB_PROXY, { tryBrowser: 'google-chrome' });
    }
  }, [lp.startParam]);

  return <main>Loading...</main>;
}
