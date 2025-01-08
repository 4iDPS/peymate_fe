import { useNavigate } from '@tanstack/react-router';
import { miniApp, openLink, useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';

export default function LoadingScreen() {
  const lp = useLaunchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (lp.startParam === 'login_success') {
      navigate({ to: '/home' });
    } else {
      const user = lp.initData?.user;
      if (!user) {
        alert('User not found');
        return;
      }
    }
  }, [lp.startParam]);

  return (
    <main>
      <button
        onClick={() => {
          const user = lp.initData?.user;
          if (!user) {
            alert('User not found');
            return;
          }

          if (openLink.isAvailable()) {
            openLink(process.env.DFX_II_WEB_PROXY + '/?tg_id=' + user.id, {
              tryBrowser: 'chrome',
            });

            // close the miniapp if it's available
            if (miniApp.close.isAvailable()) {
              miniApp.close();
            }
          } else {
            alert('openLink is not available');
          }
        }}
      >
        Next
      </button>
    </main>
  );
}
