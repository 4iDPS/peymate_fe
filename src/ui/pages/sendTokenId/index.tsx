import { Button } from '@/ui/components/Button';
import Typography from '@/ui/components/Typography';
import { useLoaderData } from '@tanstack/react-router';

export default function SendTokenId() {
  const loaderData = useLoaderData({ from: '/send/$tokenId' });

  return (
    <div className="flex flex-col w-full pt-4 pb-8">
      <Typography tag="h1" className="mb-auto">
        {loaderData.tokenId}
      </Typography>

      <Button
        size={'icon'}
        onClick={() => {
          // TODO: do navigate here
        }}
      >
        Continue
      </Button>
    </div>
  );
}
