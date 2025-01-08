import { Button } from '@/components/ui/button';

function App() {
  return (
    <>
      <h1 className="text-4xl font-bold text-center">
        <label className="text-white [text-shadow:_0_1px_0_rgb(0_0_0_/_40%)]">Pey</label>
        <label className="text-[#27C2AD] [text-shadow:_0_1px_0_rgb(0_0_0_/_40%)]">mate</label>
      </h1>
      <Button className="bg-tg-background">
        <p className="text-green font-roboto">Click</p>
        <p className="text-red-500 font-alata">Click</p>
      </Button>
    </>
  );
}

export default App;
