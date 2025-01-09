import { useNavigate } from '@tanstack/react-router';
import { miniApp, openLink, useLaunchParams } from '@telegram-apps/sdk-react';
import { Button } from '@/ui/components/Button';
import { useEffect } from 'react';
import Typography from '@/ui/components/Typography';

export default function Initial() {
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

  const authenticateII = () => {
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
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-4">
      <div className="flex flex-col items-center justify-center mt-auto gap-12 w-72">
        <div className="flex items-center justify-center overflow-hidden">
          <img
            className="object-contain h-full w-full"
            src="/peymate-logo.png"
            alt="peymate logo"
          />
        </div>
        <div className="flex items-center justify-center">
          <Typography tag="h1" variant="slogan">
            Simplified, Decentralized Sending and Spending
          </Typography>
        </div>
      </div>
      <Button
        className="mt-auto mb-4"
        onClick={() => {
          navigate({ to: '/home' });
        }}
      >
        <Typography tag="span" variant="button" size="semibold">
          Next
        </Typography>
      </Button>
    </div>
  );
}
