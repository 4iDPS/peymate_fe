import { useAuthClient } from "@dfinity/use-auth-client";
import { useState } from "react";

// TODO: move this into a d.ts file
export interface ProcessEnv {
  [key: string]: string | undefined;
}

declare var process: {
  env: ProcessEnv;
};

// grab CANISTER_ID coming from the generated .env file
const CANISTER_BE_ORIGIN = `http://${process.env.CANISTER_ID_BACKEND}.localhost:4943`;
const CANISTER_IDENTITY_PROVIDER = `http://${process.env.CANISTER_ID_INTERNET_IDENTITY}.localhost:4943`;

const WALLET_ADDRESS = "UQDkms5xKTmeQ6xyyHCZKDbz8QvYwAsuuj_-i6pOBDLudmPp";

function App() {
  const [balance, setBalance] = useState(0);
  const [error, setError] = useState("");

  const { isAuthenticated, login, logout } = useAuthClient({
    loginOptions: {
      identityProvider: CANISTER_IDENTITY_PROVIDER,
    },
  });

  const handleGetBalance = async () => {
    const res = await fetch(`${CANISTER_BE_ORIGIN}/get-balance`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        address: WALLET_ADDRESS,
      }),
    });

    const data = await res.json();

    try {
      let balance = parseFloat(BigInt(data.result).toString()) / 10 ** 9;
      console.log({ balance, data });
      setBalance(balance);
    } catch (e) {
      setError(`Error: ${e}`);
    }
  };

  return (
    <main>
      <img src="/logo2.svg" alt="DFINITY logo" />
      <br />
      <br />

      <button onClick={login}>Login II</button>
      <button onClick={logout}>Logout II</button>
      <button onClick={handleGetBalance}>Get Balance</button>
      <button>Get Transaction</button>

      <br />
      <br />

      <p>{isAuthenticated ? "You are logged in" : "You are not logged in"}</p>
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
