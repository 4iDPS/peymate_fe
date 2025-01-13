import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/send_/$tokenId/confirm')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div className="text-white">Hello "/send/$tokenId/confirm"!</div>;
}
