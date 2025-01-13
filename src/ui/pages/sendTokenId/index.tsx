import { Button } from '@/ui/components/Button';
import Typography from '@/ui/components/Typography';
import { useLoaderData, useNavigate } from '@tanstack/react-router';

export default function SendTokenId() {
  const navigate = useNavigate();
  const loaderData = useLoaderData({ from: '/send/$tokenId' });

  return (
    <div className="flex flex-col w-full pt-4 pb-8">
      <Typography tag="h1" className="mb-auto">
        {loaderData.tokenId}
      </Typography>

      <Button
        size={'icon'}
        onClick={() => {
          navigate({
            to: '/send/$tokenId/confirm',
            params: {
              tokenId: loaderData.tokenId,
            },
          });
        }}
      >
        <Typography tag="span" size="semibold">
          Continue
        </Typography>
      </Button>
    </div>
  );
}
