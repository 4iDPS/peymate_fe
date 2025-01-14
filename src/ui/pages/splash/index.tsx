import PeymateLogo from '@/assets/icons/PeymateLogo';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate({ to: '/initial' });
  }, []);

  return (
    <div className="flex justify-center items-center h-full w-full">
      <PeymateLogo />
    </div>
  );
}
