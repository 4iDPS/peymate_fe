import express from "express";
import { Server } from "azle/experimental";

const TON_API_URL = "https://testnet.toncenter.com/api/v2/";
const API_KEY =
  "&api_key=12ef1fc91b0d4ee237475fed09efc66af909d83f72376c7c3c42bc9170847ecb";

export default Server(() => {
  const app = express();

  app.use(express.json());

  /** Get wallet balance using http outcall to TON RPC */
  app.post("/get-balance", (req, res) => {
    let address = req.body.address;

    if (!address) {
      res.send("Address is required in the request body");
      return;
    }

    const url = `${TON_API_URL}getAddressBalance?address=${address}${API_KEY}`;
    try {
      fetch(url).then((result) => {
        result.text().then((t) => {
          res.send(t);
        });
      });
    } catch (e) {
      res.send(`Error: ${e}<br />Url: ${url}`);
    }
  });

  /** Get wallet transaction using http outcall to TON RPC */
  app.post("/get-transaction", (req, res) => {
    let address = req.body.address;

    if (!address) {
      res.send("Address is required in the request body");
      return;
    }

    const url = `${TON_API_URL}getTransactions?address=${address}${API_KEY}`;
    try {
      fetch(url).then((res0) => {
        res0.text().then((t) => {
          res.send(t);
        });
      });
    } catch (e) {
      res.send(`Error: ${e}<br />Url: ${url}`);
    }
  });

  return app.listen();
});
