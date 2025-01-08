import { Button } from '@/components/ui/button';

function App() {
  return (
    <>
      <Button className="bg-tg-background">
        <p className="text-green font-roboto">Click</p>
        <p className="text-green font-alata">Click</p>
      </Button>
      <div className="text-4xl font-bold text-center align-center h-lvh flex justify-center items-center bg-tg-background">
        <h1>
          <label className="text-white [text-shadow:_0_1px_0_rgb(0_0_0_/_40%)]">Pey</label>
          <label className="text-[#27C2AD] [text-shadow:_0_1px_0_rgb(0_0_0_/_40%)]">mate</label>
        </h1>
        <p> Vercel deploy</p>
      </div>
      <footer>Vercel deploy</footer>
    </>
  );
}

export default App;
