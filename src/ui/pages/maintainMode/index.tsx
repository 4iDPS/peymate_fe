import Typography from '@/ui/components/Typography';

export default function MaintainMode() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center pt-4 pb-8">
      <div className="flex flex-col items-center justify-center gap-12 w-72">
        <div className="flex items-center justify-center overflow-hidden">
          <img
            className="object-contain h-full w-full"
            src="/peymate-logo.png"
            alt="peymate logo"
          />
        </div>
        <div className="flex items-center justify-center">
          <Typography tag="h1" variant="slogan">
            We've got something special in store for you. Please check back soon.
          </Typography>
        </div>
      </div>
    </div>
  );
}
