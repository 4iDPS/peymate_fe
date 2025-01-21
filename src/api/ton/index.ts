import {
  GetAddressBalanceInput,
  GetAddressBalanceResponse,
  GetTransactionsInput,
  GetTransactionsResponse,
} from './type';
import axios from 'axios';

export type ResponseResult<T> =
  | {
      data: T;
    }
  | {
      err: string;
    };

export {};

export const tonApi = () => {
  // TODO: implement axios client

  return {
    getAddressBalance: async (
      body: GetAddressBalanceInput,
    ): Promise<ResponseResult<GetAddressBalanceResponse>> => {
      if (!body.address) {
        return { err: 'Address is required in the request body' };
      }

      const url = `${process.env.TON_API_URL}getAddressBalance?address=${body.address}&api_key=${process.env.TON_API_KEY}`;

      try {
        const result = await axios.get<GetAddressBalanceResponse>(url);

        if (result.data.ok === false) {
          return { err: 'FAILED' };
        }

        return {
          data: result.data,
        };
      } catch (e) {
        return {
          err: `Error: ${e}, Url: ${url}`,
        };
      }
    },

    getTransactions: async (
      body: GetTransactionsInput,
    ): Promise<ResponseResult<GetTransactionsResponse>> => {
      if (!body.address) {
        return { err: 'Address is required in the request body' };
      }

      const url = `${process.env.TON_API_URL}getTransactions?address=${body.address}${process.env.API_KEY}`;

      try {
        const result = await axios.get<GetTransactionsResponse>(url);

        if (result.data.ok === false) {
          return { err: 'FAILED' };
        }

        return {
          data: result.data,
        };
      } catch (e) {
        return {
          err: `Error: ${e}, Url: ${url}`,
        };
      }
    },
  };
};
