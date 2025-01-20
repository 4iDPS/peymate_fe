import TgBackButton from '@/ui/components/TgBackButton';
import SendTokenId from '@/ui/pages/send/sendTokenId';
import { createFileRoute, Outlet, useMatchRoute } from '@tanstack/react-router';

const Page = () => {
  const matchRoute = useMatchRoute();
  const match = matchRoute({ to: '/send/$tokenId/confirm' });

  return (
    <>
      <TgBackButton />
      <SendTokenId
        renderProps={
          match ? (
            <div className="absolute inset-0 p-4 overflow-scroll bg-tg-secondary-background rounded-t-md motion-translate-x-in-[-2%] motion-translate-y-in-[125%] motion-duration-[0.63s]/translate motion-delay-[0.12s]/translate motion-translatey-out-100">
              <Outlet />
            </div>
          ) : (
            <></>
          )
        }
      />
    </>
  );
};

export const Route = createFileRoute('/send/$tokenId')({
  loader: async function loader({ params }) {
    return params;
  },
  component: Page,
});
