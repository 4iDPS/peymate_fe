import { useAuthClient } from "@dfinity/use-auth-client";
import { useState } from "react";
import { tonApi } from "@api/ton";

// grab CANISTER_ID coming from the generated .env file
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
    const data = await tonApi().getAddressBalance({ address: WALLET_ADDRESS });

    if ("err" in data) {
      setError(`Error: ${data.err}`);
      return;
    }

    try {
      let balance = parseFloat(BigInt(data.data.result).toString()) / 10 ** 9;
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
