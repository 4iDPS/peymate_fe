import { useEffect } from 'react';
import { backButton } from '@telegram-apps/sdk-react';
import { useRouter } from '@tanstack/react-router';

/**
 * Component which controls the Back Button visibility.
 */
export default function TgBackButton() {
  const router = useRouter();

  useEffect(() => {
    backButton.show();

    backButton.onClick(() => {
      router.history.back();
    });
    return () => {
      backButton.hide();
    };
  }, []);

  return null;
}
