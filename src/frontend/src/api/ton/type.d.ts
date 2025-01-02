export type GetAddressBalanceInput = {
  address: string;
};

export type GetAddressBalanceResponse = {
  ok: boolean;
  result: string;
};

export type GetTransactionsInput = {
  address: string;
};

export type GetTransactionsResponse = {
  ok: boolean;
  result: string;
};
