import { Immerable } from '@/utils/models/Immerable';

export class Wallet extends Immerable {
  address: string;
  lastTransactionId: {
    '@type': string;
    lt: string;
    hash: string;
  };

  constructor() {
    super();

    this.address = '';
    this.lastTransactionId = {
      '@type': '',
      lt: '',
      hash: '',
    };
  }
}
