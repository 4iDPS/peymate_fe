import { useAuthClient } from '@dfinity/use-auth-client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { tonApi } from '@/api/ton';
import { createTonWallet } from '@/lib/wallet';
import { Link } from '@tanstack/react-router';

// grab CANISTER_ID coming from the generated .env file
const CANISTER_IDENTITY_PROVIDER =
  process.env.DFX_NETWORK === 'local'
    ? `http://${process.env.CANISTER_ID_INTERNET_IDENTITY}.localhost:4943`
    : `https://identity.icp0.io/`;

function App() {
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState(0);
  const [error, setError] = useState('');

  const { isAuthenticated, login, logout, authClient, identity } = useAuthClient({
    loginOptions: {
      identityProvider: CANISTER_IDENTITY_PROVIDER,
      windowOpenerFeatures: 'toolbar=0,location=0,menubar=0,width=500,height=500,left=100,top=100',
    },
  });

  const handleCreateWallet = async () => {
    const { wallet, address } = await createTonWallet({ client: authClient });

    console.log({ wallet, address });
    setAddress(address);
  };

  const handleGetBalance = async () => {
    const data = await tonApi().getAddressBalance({ address });

    if ('err' in data) {
      setError(`Error: ${data.err}`);
      return;
    }

    try {
      const balance = parseFloat(BigInt(data.data.result).toString()) / 10 ** 9;
      console.log({ balance, data });
      setBalance(balance);
    } catch (e) {
      setError(`Error: ${e}`);
    }
  };

  useEffect(() => {
    console.log({ authClient, identity });
  }, [isAuthenticated]);

  return (
    <main>
      <img src="/logo2.svg" alt="DFINITY logo" />
      <br />
      <br />
      <Button>Shadcn check</Button>
      <button onClick={login}>Login II</button>
      <button onClick={logout}>Logout II</button>
      <button onClick={handleCreateWallet}>Create Wallet</button>
      <button onClick={handleGetBalance}>Get Balance</button>
      <br />
      <br />
      <Link to="." className="[&.active]:font-bold">
        Home
      </Link>{' '}
      <Link to="/about" className="[&.active]:font-bold">
        About
      </Link>
      <p>{isAuthenticated ? 'You are logged in' : 'You are not logged in'}</p>
      {isAuthenticated && <p>Principal: {authClient?.getIdentity().getPrincipal().toText()}</p>}
      <br />
      <h3>Wallet Balance</h3>
      <p>{balance}</p>
      <br />
      <br />
      {error && <pre>{error}</pre>}
    </main>
  );
}

export default App;
