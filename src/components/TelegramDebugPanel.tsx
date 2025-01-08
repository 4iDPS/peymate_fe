import { initDataUser, useLaunchParams } from '@telegram-apps/sdk-react';

const II_WEB_PROXY = process.env.DFX_II_WEB_PROXY;

// for testing telegram mini app sdk
export default function TelegramDebugPanel() {
  const lp = useLaunchParams();
  const user = initDataUser();

  return <pre>{JSON.stringify({ lp, user, ii_proxy_url: II_WEB_PROXY })}</pre>;
}
