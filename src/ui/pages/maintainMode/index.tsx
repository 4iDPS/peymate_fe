// grab CANISTER_ID coming from the generated .env file

import Typography from '@/ui/components/Typography';

function MaintainMode() {
  return (
    <main className="w-full">
      <div className="text-center pb-3.5">
        <Typography tag="h1" variant="title" className="text-2xl font-bold">
          This Bot is under maintenance.
        </Typography>
      </div>
    </main>
  );
}

export default MaintainMode;
