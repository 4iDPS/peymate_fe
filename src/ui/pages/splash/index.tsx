import PeymateLogo from '@/assets/icons/PeymateLogo';
import { useNavigate } from '@tanstack/react-router';
import { useLaunchParams } from '@telegram-apps/sdk-react';
import { useEffect } from 'react';

export default function Splash() {
  const lp = useLaunchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (lp.startParam === 'login_success') {
      navigate({ to: '/home' });
    } else {
      // TOOD: check if user is authenticated
      const user = lp.initData?.user;
      if (!user) {
        alert('User not found');
        // return;
      }

      navigate({ to: '/initial' });
    }
  }, [lp.startParam]);

  return (
    <div className="flex justify-center items-center h-full w-full">
      <PeymateLogo />
    </div>
  );
}
